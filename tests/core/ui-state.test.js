import test from "node:test";
import assert from "node:assert/strict";
import { selectUiState, tabState, ENDED_TTL_MS } from "../../src/core/ui-state.js";
import { UI_STATE as S, PRIMARY_ACTION, ATTENTION_RANK, BADGE } from "../../src/core/states.js";
import { STATE_COPY, tooltipFor } from "../../src/core/copy.js";
import { t } from "../../src/shared/i18n.js";
import { VIEWS, PRIMARY_LABEL } from "../../src/popup/views/index.js";

const NOW = 1_000_000_000;
const snap = (over = {}) => ({
  sessionId: "s", recordId: "r", platform: "meet", meetingCode: "abc-defg-hij",
  page: "in-call", captions: "on", recorder: "capturing", counters: { entries: 3, speakers: 2 },
  saveHealth: "ok", stale: null, endedAt: null, acknowledgedAt: null, wipedAt: null, ...over,
});
const entry = (tabId, over = {}) => ({ sessionId: `s${tabId}`, tabId, windowId: 1, seenAt: NOW, snapshot: snap(over) });
const pick = (registry, activeTabId = 1, flags = { onboardingDone: true }) =>
  selectUiState({ registry, activeTabId, flags, now: NOW });

test("tab state table", () => {
  const cases = [
    [{ page: "home" }, S.ON_MEET_IDLE, "home"],
    [{ page: "unknown" }, S.ON_MEET_IDLE, "home"],
    [{ page: "lobby" }, S.ON_MEET_IDLE, "lobby"],
    [{ captions: "off", counters: { entries: 0 } }, S.CAPTIONS_OFF, null],
    [{ captions: "off", counters: { entries: 4 } }, S.CAPTIONS_OFF, "hadEntries"],
    [{ captions: "unknown", counters: { entries: 0 } }, S.CAPTIONS_OFF, null],
    [{ captions: "unreadable" }, S.CAPTURE_BROKEN, null],
    [{ recorder: "ready" }, S.READY, null],
    [{ recorder: "capturing" }, S.CAPTURING, null],
    [{ recorder: "paused" }, S.PAUSED, null],
    [{ page: "ended", endedAt: NOW - 1000 }, S.MEETING_ENDED, null],
    [{ page: "ended", endedAt: NOW - ENDED_TTL_MS - 1 }, S.ON_MEET_IDLE, "home"],
    [{ page: "ended", endedAt: NOW - 1000, acknowledgedAt: NOW }, S.ON_MEET_IDLE, "home"],
    [{ stale: { reason: "updated" } }, S.NEEDS_RELOAD, null],
    [{ stale: { reason: "orphaned" } }, S.NEEDS_RELOAD, null],
    [{ stale: { reason: "unreachable" } }, S.MEET_TAB_ELSEWHERE, "asleep"],
  ];
  for (const [over, state, variant] of cases) {
    const got = tabState(snap(over), { now: NOW });
    assert.deepEqual([got.state, got.variant], [state, variant], JSON.stringify(over));
  }
});

test("no Meet tab: NO_MEETING_TAB, or the meeting that just ended", () => {
  assert.equal(pick([]).state, S.NO_MEETING_TAB);
  const justEnded = { id: "r", status: "complete", endedAt: NOW - 60_000, acknowledgedAt: null, entryCount: 5 };
  const ui = selectUiState({ registry: [], activeTabId: 1, flags: { onboardingDone: true, lastEnded: justEnded }, now: NOW });
  assert.equal(ui.state, S.MEETING_ENDED);
  assert.equal(ui.fromStorage, justEnded);
  const old = { ...justEnded, endedAt: NOW - ENDED_TTL_MS - 5 };
  assert.equal(selectUiState({ registry: [], activeTabId: 1, flags: { lastEnded: old }, now: NOW }).state, S.NO_MEETING_TAB);
});

test("the active tab wins; otherwise the most urgent tab", () => {
  const registry = [entry(1, { recorder: "paused" }), entry(2, { recorder: "capturing" })];
  assert.equal(pick(registry, 1).focus.tabId, 1);
  const elsewhere = pick(registry, 99);
  assert.equal(elsewhere.focus.tabId, 2);
  assert.equal(elsewhere.elsewhere, true);
  assert.deepEqual(elsewhere.chips, ["elsewhere"]);
  assert.deepEqual(elsewhere.others.map((o) => o.entry.tabId), [1]);
});

test("a tab with nothing to show, seen from another tab, becomes 'meeting is elsewhere'", () => {
  const ui = pick([entry(1, { page: "home" })], 99);
  assert.equal(ui.state, S.MEET_TAB_ELSEWHERE);
  assert.equal(ui.primary, "switch");
});

test("captions off in another tab: the primary action is to go there", () => {
  assert.equal(pick([entry(1, { captions: "off" })], 99).primary, "switch");
  assert.equal(pick([entry(1, { captions: "off" })], 1).primary, "got-it");
});

test("banners come from save health and a wiped store, and can be dismissed", () => {
  const ids = (over, flags) => pick([entry(1, over)], 1, { onboardingDone: true, ...flags }).banners.map((b) => b.id);
  assert.deepEqual(ids({ saveHealth: "retrying" }), ["save-retrying"]);
  assert.deepEqual(ids({ saveHealth: "failing" }), ["save-failing"]);
  assert.deepEqual(ids({ saveHealth: "quota" }), ["storage-full"]);
  assert.deepEqual(ids({ wipedAt: 5 }), ["wiped"]);
  assert.deepEqual(ids({ wipedAt: 5 }, { dismissedBanners: ["wiped:5"] }), []);
});

test("first run is an overlay, not a state", () => {
  assert.deepEqual(pick([entry(1)], 1, { onboardingDone: false }).overlays, ["first-run"]);
  assert.deepEqual(pick([entry(1)], 1, { onboardingDone: true }).overlays, []);
});

test("every state has copy, a view, a tooltip entry, one primary action and an attention rank", () => {
  for (const state of Object.values(S)) {
    const copy = STATE_COPY[state]({ variant: null, code: "abc", entries: 2, title: "t", platform: { captionsToggle: { label: "CC", key: "C" } } }, t);
    assert.ok(copy.pill && copy.heading, `${state} copy`);
    assert.equal(typeof VIEWS[state], "function", `${state} view`);
    assert.ok(state in PRIMARY_ACTION, `${state} primary action declared`);
    assert.ok(state in ATTENTION_RANK, `${state} rank`);
    if (PRIMARY_ACTION[state]) assert.ok(PRIMARY_LABEL[PRIMARY_ACTION[state]], `${state} primary label`);
    if (BADGE[state]) assert.match(BADGE[state].text, /^[\x20-\x7e]{1,4}$/, `${state} badge is short ASCII`);
  }
  assert.equal(tooltipFor("nope", {}, t), "VoiceKeep");
  assert.equal(tooltipFor(S.CAPTURING, { entries: 1 }, t), "VoiceKeep - capturing, 1 message");
});

test("every view returns rows for a live snapshot", () => {
  for (const state of Object.values(S)) {
    const spec = VIEWS[state]({ snapshot: snap(), summary: { entryCount: 2 }, settings: { features: {} } });
    assert.ok(Array.isArray(spec.stats) && Array.isArray(spec.secondary), state);
  }
});
