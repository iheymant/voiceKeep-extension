import test from "node:test";
import assert from "node:assert/strict";
import { reduce, createState, isCapturing, EVENT as E, EFFECT as F } from "../../src/core/tab-machine.js";

const CONFIG = { autoStart: true, captionsOffGraceMs: 3000, unreadableAfterMs: 5000, rejoinMergeMs: 10 * 60_000 };
const mk = (config = {}) => createState({ sessionId: "s1", meetingCode: "abc-defg-hij", platform: "meet", config: { ...CONFIG, ...config }, at: 0 });

const SIG = {
  inCallCaptionsOn: { page: "in-call", confidence: "high", captions: "on", container: true },
  inCallCaptionsOff: { page: "in-call", confidence: "high", captions: "off", container: false },
  inCallBroken: { page: "in-call", confidence: "high", captions: "on", container: true },
  lobby: { page: "lobby", confidence: "high", captions: "unknown", container: false },
  home: { page: "home", confidence: "high", captions: "unknown", container: false },
  ended: { page: "ended", confidence: "high", captions: "unknown", container: false, ended: { reason: "left" } },
};

const obs = (at, signals, extra = {}) => ({ type: E.OBSERVED, at, signals, parse: { health: "ok" }, sessionId: `cand-${at}`, ...extra });
const types = (effects) => effects.map((e) => e.type);

/** Apply events in order; returns the final state and every effect list. */
function run(state, events) {
  const all = [];
  for (const ev of events) {
    const r = reduce(state, ev);
    state = r.state;
    all.push(r.effects);
  }
  return { state, effects: all };
}

const capturing = () => run(mk(), [obs(0, SIG.inCallCaptionsOn)]).state;

test("joining a call with captions on starts capture when autoStart is on", () => {
  const { state, effects } = run(mk(), [obs(0, SIG.inCallCaptionsOn)]);
  assert.equal(state.page, "in-call");
  assert.equal(state.captions, "on");
  assert.equal(state.recorder, "capturing");
  assert.ok(isCapturing(state));
  assert.deepEqual(types(effects[0]), [F.NEW_SESSION, F.START_CAPTURE, F.SHOW_HINT]);
});

test("autoStart off: waits in ready until the user presses Start", () => {
  const { state, effects } = run(mk({ autoStart: false }), [obs(0, SIG.inCallCaptionsOn)]);
  assert.equal(state.recorder, "ready");
  assert.ok(!types(effects[0]).includes(F.START_CAPTURE));
  const started = reduce(state, { type: E.USER_START, at: 10 });
  assert.equal(started.state.recorder, "capturing");
  assert.deepEqual(types(started.effects), [F.START_CAPTURE]);
});

test("lobby and home never capture and never create a session", () => {
  for (const sig of [SIG.lobby, SIG.home]) {
    const { state, effects } = run(mk(), [obs(0, sig)]);
    assert.equal(state.page, sig.page);
    assert.deepEqual(effects[0], []);
  }
});

test("captions off is applied only after the grace period", () => {
  let { state } = run(mk(), [obs(0, SIG.inCallCaptionsOn)]);
  let r = reduce(state, obs(1000, SIG.inCallCaptionsOff));
  r = reduce(r.state, { type: E.TICK, at: 2000 });
  assert.equal(r.state.captions, "on", "a blink is not a gap");
  assert.deepEqual(r.effects, []);
  r = reduce(r.state, { type: E.TICK, at: 4000 });
  assert.equal(r.state.captions, "off");
  assert.deepEqual(types(r.effects), [F.FLUSH, F.STOP_CAPTURE]);
  assert.deepEqual(r.state.gaps.map((g) => [g.reason, g.to]), [["captions-off", undefined]]);
});

test("captions coming back closes the gap and restarts capture", () => {
  let s = run(mk(), [obs(0, SIG.inCallCaptionsOn), obs(1000, SIG.inCallCaptionsOff), { type: E.TICK, at: 5000 }]).state;
  const r = reduce(s, obs(9000, SIG.inCallCaptionsOn));
  assert.equal(r.state.captions, "on");
  assert.equal(r.state.gaps[0].to, 9000);
  assert.ok(types(r.effects).includes(F.START_CAPTURE));
});

test("a container the parser cannot read becomes unreadable after its delay", () => {
  let s = capturing();
  const failing = { type: E.OBSERVED, at: 1000, signals: SIG.inCallBroken, parse: { health: "failing" }, sessionId: "x" };
  s = reduce(s, failing).state;
  assert.equal(s.captions, "on");
  const r = reduce(s, { type: E.TICK, at: 7000 });
  assert.equal(r.state.captions, "unreadable");
  assert.deepEqual(types(r.effects), [F.FLUSH, F.STOP_CAPTURE]);
  assert.equal(r.state.gaps.at(-1).reason, "unreadable");
});

test("pause: flush, seal, stop, remember; resume: arm ignore BEFORE capture restarts", () => {
  const s = capturing();
  const paused = reduce(s, { type: E.USER_PAUSE, at: 100 });
  assert.equal(paused.state.recorder, "paused");
  assert.deepEqual(types(paused.effects), [F.FLUSH, F.SEAL_STRATEGY, F.STOP_CAPTURE, F.PERSIST_PREF]);
  const resumed = reduce(paused.state, { type: E.USER_RESUME, at: 200 });
  assert.deepEqual(types(resumed.effects), [F.ARM_IGNORE_UNTIL_CHANGE, F.PERSIST_PREF, F.START_CAPTURE]);
  assert.equal(resumed.state.gaps[0].to, 200);
});

test("while paused, captions toggling never restarts capture", () => {
  let s = reduce(capturing(), { type: E.USER_PAUSE, at: 100 }).state;
  const all = run(s, [obs(1000, SIG.inCallCaptionsOff), { type: E.TICK, at: 6000 }, obs(7000, SIG.inCallCaptionsOn)]);
  assert.ok(all.effects.flat().every((e) => e.type !== F.START_CAPTURE));
  assert.equal(all.state.recorder, "paused");
});

test("a paused tab stays paused when the page reloads (SESSION_RESTORED)", () => {
  const joined = run(mk(), [{ type: E.SESSION_RESTORED, paused: true }, obs(0, SIG.inCallCaptionsOn)]);
  assert.equal(joined.state.recorder, "paused");
  assert.ok(!types(joined.effects[1]).includes(F.START_CAPTURE));
});

test("leaving the call ends the session and opens a rejoin gap", () => {
  const r = reduce(capturing(), obs(5000, SIG.ended));
  assert.equal(r.state.page, "ended");
  assert.equal(r.state.endReason, "left");
  assert.deepEqual(types(r.effects), [F.FLUSH, F.STOP_CAPTURE, F.END_SESSION, F.RUN_HOOK]);
  assert.equal(r.state.gaps.at(-1).reason, "rejoin");
});

test("rejoin inside the merge window continues the same transcript", () => {
  const s = run(capturing(), [obs(5000, SIG.ended)]).state;
  const r = reduce(s, obs(5000 + 60_000, SIG.inCallCaptionsOn));
  assert.equal(r.state.sessionId, "s1");
  assert.ok(!types(r.effects).includes(F.NEW_SESSION));
  assert.equal(r.state.gaps.find((g) => g.reason === "rejoin").to, 65_000);
});

test("rejoin after the window starts a new session", () => {
  const s = run(capturing(), [obs(5000, SIG.ended)]).state;
  const r = reduce(s, obs(5000 + 11 * 60_000, SIG.inCallCaptionsOn));
  assert.notEqual(r.state.sessionId, "s1");
  assert.ok(types(r.effects).includes(F.NEW_SESSION));
  assert.deepEqual(r.state.gaps, []);
});

test("Clear starts a new record and keeps the old one for undo", () => {
  const r = reduce(capturing(), { type: E.USER_CLEAR, sessionId: "s2", token: "t", at: 50 });
  assert.equal(r.state.sessionId, "s2");
  assert.deepEqual(r.effects, [{ type: F.RESET_STORE, sessionId: "s2", token: "t", keepOld: true, undo: true }]);
  const undone = reduce(r.state, { type: E.USER_UNDO_CLEAR, sessionId: "s1", token: "t", at: 60 });
  assert.equal(undone.state.sessionId, "s1");
  assert.deepEqual(types(undone.effects), [F.RESTORE_STORE]);
});

test("storage wiped: new record, banner flag, old one not kept", () => {
  const r = reduce(capturing(), { type: E.STORAGE_WIPED, sessionId: "s9", at: 77 });
  assert.equal(r.state.wipedAt, 77);
  assert.equal(r.effects[0].keepOld, false);
});

test("save results: three failures to failing, success resets, quota and orphaned are distinct", () => {
  const fail = { type: E.SAVE_RESULT, ok: false, error: { kind: "io" } };
  let s = capturing();
  s = reduce(s, fail).state;
  assert.equal(s.saveHealth, "retrying");
  s = reduce(reduce(s, fail).state, fail).state;
  assert.equal(s.saveHealth, "failing");
  s = reduce(s, { type: E.SAVE_RESULT, ok: true }).state;
  assert.deepEqual([s.saveHealth, s.saveFailures], ["ok", 0]);
  assert.equal(reduce(s, { ...fail, error: { kind: "quota" } }).state.saveHealth, "quota");
  const orphaned = reduce(s, { ...fail, error: { kind: "context-invalidated" } });
  assert.equal(orphaned.state.stale.reason, "orphaned");
  assert.deepEqual(orphaned.effects, [{ type: F.SHOW_HINT, kind: "stale" }]);
});

test("first entry runs onMeetingStart once", () => {
  const counters = { entries: 1, speakers: 1, last: "Ann" };
  const first = reduce(capturing(), { type: E.ENTRY_COMMITTED, counters, at: 1 });
  assert.deepEqual(first.effects, [{ type: F.RUN_HOOK, name: "onMeetingStart" }]);
  const second = reduce(first.state, { type: E.ENTRY_COMMITTED, counters: { ...counters, entries: 2 }, at: 2 });
  assert.deepEqual(second.effects, []);
});

test("captions-off hint appears once, after 10 s", () => {
  let s = run(mk(), [obs(0, SIG.inCallCaptionsOff), { type: E.TICK, at: 4000 }]).state;
  assert.equal(s.captions, "off");
  let r = reduce(s, { type: E.TICK, at: 9000 });
  assert.deepEqual(r.effects, []);
  r = reduce(r.state, { type: E.TICK, at: 11_000 });
  assert.deepEqual(r.effects, [{ type: F.SHOW_HINT, kind: "captions-off" }]);
  assert.deepEqual(reduce(r.state, { type: E.TICK, at: 20_000 }).effects, []);
});

test("unknown events change nothing", () => {
  const s = capturing();
  const r = reduce(s, { type: "SOMETHING_NEW", at: 1 });
  assert.equal(r.state, s);
  assert.deepEqual(r.effects, []);
});

// ---- properties over random event sequences --------------------------------------------------

function rng(seed) {
  let x = seed;
  return () => ((x = (x * 1664525 + 1013904223) % 4294967296) / 4294967296);
}

function randomEvent(rand, at) {
  const sigs = Object.values(SIG);
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const kind = Math.floor(rand() * 11);
  switch (kind) {
    case 0: case 1: case 2: return obs(at, pick(sigs), { parse: { health: rand() < 0.2 ? "failing" : "ok" } });
    case 3: case 4: return { type: E.TICK, at };
    case 5: return { type: E.USER_PAUSE, at };
    case 6: return { type: E.USER_RESUME, at };
    case 7: return { type: E.USER_START, at };
    case 8: return { type: E.CALL_ENDED, at, reason: "left" };
    case 9: return { type: E.USER_END_AND_SAVE, at };
    default: return { type: E.SAVE_RESULT, ok: rand() < 0.5, error: { kind: "io" } };
  }
}

const deepFreeze = (o) => {
  if (o && typeof o === "object" && !Object.isFrozen(o)) {
    Object.freeze(o);
    Object.values(o).forEach(deepFreeze);
  }
  return o;
};

test("invariants hold over 300 random sequences", () => {
  for (let seed = 1; seed <= 300; seed++) {
    const rand = rng(seed);
    let state = deepFreeze(mk());
    let at = 0;
    for (let i = 0; i < 60; i++) {
      at += Math.floor(rand() * 4000);
      const ev = deepFreeze(randomEvent(rand, at));
      const r = reduce(state, ev); // throws if the reducer mutates frozen input
      const ctx = `seed ${seed} step ${i} ${ev.type}`;

      if (types(r.effects).includes(F.START_CAPTURE)) {
        assert.equal(r.state.page, "in-call", ctx);
        assert.equal(r.state.captions, "on", ctx);
        assert.equal(r.state.recorder, "capturing", ctx);
      }
      assert.equal(isCapturing(r.state), r.state.page === "in-call" && r.state.captions === "on" && r.state.recorder === "capturing", ctx);
      for (const g of r.state.gaps) if (g.to !== undefined) assert.ok(g.to >= g.from, `${ctx}: gap ends before it starts`);
      if (r.state.page === "ended") {
        const open = r.state.gaps.filter((g) => g.to === undefined);
        assert.ok(open.every((g) => g.reason === "rejoin"), `${ctx}: only the rejoin gap may stay open after the call ends`);
      }
      if (ev.type === E.USER_PAUSE && state.page === "in-call") assert.equal(r.state.recorder, "paused", ctx);
      state = deepFreeze(r.state);
    }
  }
});

test("the reducer is deterministic", () => {
  const events = [obs(0, SIG.inCallCaptionsOn), { type: E.TICK, at: 500 }, { type: E.USER_PAUSE, at: 900 }, obs(1500, SIG.ended)];
  assert.deepEqual(run(mk(), events), run(mk(), events));
});
