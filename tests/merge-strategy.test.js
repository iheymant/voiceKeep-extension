import test from "node:test";
import assert from "node:assert/strict";
import { createMergeStrategy, classifyChange } from "../src/content/transcript/merge-strategy.js";
import { createTranscriptStore } from "../src/content/transcript/transcript-store.js";
import { BASE_SCHEMA } from "../src/core/settings-schema.js";
import { resolveSettings, defaultsOf } from "../src/core/settings-core.js";

const DEFAULT_SETTINGS = defaultsOf(BASE_SCHEMA);

const cfg = DEFAULT_SETTINGS.merge;
let n = 0;
const genId = () => `e${++n}`;

function rig(overrides = {}) {
  n = 0;
  const settings = resolveSettings(BASE_SCHEMA, overrides);
  const strategy = createMergeStrategy(settings, { genId });
  const holder = { store: createTranscriptStore({ platform: "meet", meetingId: "abc", title: "t", startedAt: 0, id: "T" }) };
  const apply = (ops) => holder.store.apply(ops);
  const delay = settings.capture.stabilityDelayMs;
  return {
    strategy,
    get store() {
      return holder.store;
    },
    // Clear starts a new record (see session.js), so tests do the same
    newRecord() {
      holder.store = createTranscriptStore({ platform: "meet", meetingId: "abc", title: "t", startedAt: 0, id: "T2" });
    },
    // feed a snapshot at time t, then let time pass (ticks) up to t+wait
    feed(t, caps, wait = 0) {
      apply(strategy.ingest(caps, t));
      if (wait) apply(strategy.tick(t + wait));
    },
    settle(t) {
      apply(strategy.tick(t + delay + 1));
    },
    texts: () => holder.store.getTranscript().entries.map((e) => `${e.speaker}: ${e.text}`),
  };
}
const b = (blockId, speaker, text) => ({ blockId, speaker, text });

test("classifyChange basics", () => {
  assert.equal(classifyChange("hello", "hello", cfg), "same");
  assert.equal(classifyChange("hello world", "Hello, world.", cfg), "extension");
  assert.equal(classifyChange("hello wor", "hello world and more", cfg), "extension");
  assert.equal(classifyChange("their house is big", "there house is big", cfg), "revision");
  assert.equal(classifyChange("totally different words here", "nothing alike at all", cfg), "unrelated");
  const old = "a b c d e f g h i j";
  assert.equal(classifyChange(old, "g h i j k l m", { ...cfg, minSlideWords: 4 }), "slide");
});

test("debounce: nothing is stored until text is stable", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "hello")]);
  r.feed(500, [b("b1", "Ann", "hello wor")]);
  r.feed(1000, [b("b1", "Ann", "hello world")]);
  r.settle(1000 - 1200); // too early
  r.strategy.tick(1500);
  assert.deepEqual(r.texts(), []);
  r.settle(1000);
  assert.deepEqual(r.texts(), ["Ann: hello world"]);
});

test("in-place revision overwrites the entry instead of duplicating", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "their house is big")]);
  r.settle(0);
  r.feed(5000, [b("b1", "Ann", "There house is big, and red.")]);
  r.settle(5000);
  assert.deepEqual(r.texts(), ["Ann: There house is big, and red."]);
});

test("punctuation-only change updates, never creates a '.' entry", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "hello world")]);
  r.settle(0);
  r.feed(3000, [b("b1", "Ann", "hello world.")]);
  r.settle(3000);
  assert.deepEqual(r.texts(), ["Ann: hello world."]);
});

test("same element reused for a new utterance -> new entry", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "first thought entirely")]);
  r.settle(0);
  r.feed(5000, [b("b1", "Ann", "something else altogether now")]);
  r.settle(5000);
  assert.deepEqual(r.texts(), ["Ann: first thought entirely", "Ann: something else altogether now"]);
});

test("long monologue: text scrolled off the top is kept", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "one two three four five six seven eight")]);
  r.settle(0);
  r.feed(4000, [b("b1", "Ann", "five six seven eight nine ten eleven")]);
  r.settle(4000);
  assert.deepEqual(r.texts(), ["Ann: one two three four five six seven eight nine ten eleven"]);
  // a later revision of the visible window must not drop the scrolled-off prefix
  r.feed(8000, [b("b1", "Ann", "Five six seven eight nine ten eleven twelve")]);
  r.settle(8000);
  assert.deepEqual(r.texts(), ["Ann: one two three four Five six seven eight nine ten eleven twelve"]);
});

test("speaker switch mid-sentence: separate entries, ordered by when speech began", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "I think we should")]);
  r.feed(500, [b("b1", "Ann", "I think we should ship"), b("b2", "Bob", "wait")]);
  r.feed(900, [b("b1", "Ann", "I think we should ship it"), b("b2", "Bob", "wait a second")]);
  r.settle(900);
  assert.deepEqual(r.texts(), ["Ann: I think we should ship it", "Bob: wait a second"]);
});

test("speaker label changes on the same block -> split, not merged", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "hello there")]);
  r.feed(300, [b("b1", "Bob", "hi back")]);
  r.settle(300);
  assert.deepEqual(r.texts(), ["Ann: hello there", "Bob: hi back"]);
});

test("block removed before debounce fires: text is committed immediately", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "short sentence")]);
  r.feed(200, []); // Meet removed the block
  assert.deepEqual(r.texts(), ["Ann: short sentence"]);
});

test("same speaker resumes later with new element and related text -> continuation", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "let us look at the budget")]);
  r.settle(0);
  r.feed(3000, []);
  r.feed(4000, [b("b2", "Ann", "let us look at the budget for next quarter")]);
  r.settle(4000);
  assert.deepEqual(r.texts(), ["Ann: let us look at the budget for next quarter"]);
});

test("same speaker resumes with unrelated text -> new entry", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "let us look at the budget")]);
  r.settle(0);
  r.feed(3000, []);
  r.feed(4000, [b("b2", "Ann", "any questions from anyone")]);
  r.settle(4000);
  assert.equal(r.texts().length, 2);
});

test("two people with the same display name do not share state", () => {
  const r = rig();
  r.feed(0, [b("b1", "Sam", "I own the backend"), b("b2", "Sam", "and I own design")]);
  r.settle(0);
  assert.deepEqual(r.texts().sort(), ["Sam: I own the backend", "Sam: and I own design"].sort());
});

test("append-delta mode reproduces 0.1.x (append suffix only)", () => {
  const r = rig({ merge: { mode: "append-delta" } });
  r.feed(0, [b("b1", "Ann", "hello")]);
  r.settle(0);
  r.feed(3000, [b("b1", "Ann", "hello world")]);
  r.settle(3000);
  assert.deepEqual(r.texts(), ["Ann: hello", "Ann: world"]);
});

test("reset: visible caption is not re-captured until it changes", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "hello world")]);
  r.settle(0);
  r.newRecord();
  r.strategy.reset();
  r.feed(5000, [b("b1", "Ann", "hello world")]);
  r.settle(5000);
  assert.deepEqual(r.texts(), []);
  r.feed(9000, [b("b1", "Ann", "fresh new talk starts")]);
  r.settle(9000);
  assert.deepEqual(r.texts(), ["Ann: fresh new talk starts"]);
});

test("flush commits pending text and nextDueTime reflects the debounce", () => {
  const r = rig();
  r.feed(100, [b("b1", "Ann", "pending text")]);
  assert.equal(r.strategy.nextDueTime(), 100 + 1200);
  r.store.apply(r.strategy.flush());
  assert.deepEqual(r.texts(), ["Ann: pending text"]);
  assert.equal(r.strategy.nextDueTime(), null);
});

// Characterization of the pause leak found in 0.2.0: a block that keeps growing while capture is
// paused used to overwrite the entry written before the pause with words spoken during it.
test("pause: words spoken while paused never reach the earlier entry", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "before the pause")]);
  r.settle(0);
  r.store.apply(r.strategy.seal());
  // capture is off: the content script does not call ingest while paused.
  // On resume the same block is on screen with longer text.
  r.strategy.armIgnore([b("b1", "Ann", "before the pause and while it was paused")], 20_000);
  r.feed(20_500, [b("b1", "Ann", "before the pause and while it was paused")]);
  r.settle(20_500);
  assert.deepEqual(r.texts(), ["Ann: before the pause"]);
});

test("pause: speech that starts after resume is captured", () => {
  const r = rig();
  r.feed(0, [b("b1", "Ann", "before the pause")]);
  r.settle(0);
  r.store.apply(r.strategy.seal());
  r.strategy.armIgnore([b("b1", "Ann", "before the pause and while it was paused")], 20_000);
  r.feed(21_000, [b("b1", "Ann", "before the pause and while it was paused and now")]);
  r.settle(21_000);
  assert.equal(r.texts().length, 2);
  assert.equal(r.texts()[0], "Ann: before the pause");
});
