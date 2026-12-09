export const STATE_VERSION = 1;

export const EVENT = Object.freeze({
  OBSERVED: "OBSERVED",
  TICK: "TICK",
  ENTRY_COMMITTED: "ENTRY_COMMITTED",
  USER_START: "USER_START",
  USER_PAUSE: "USER_PAUSE",
  USER_RESUME: "USER_RESUME",
  USER_CLEAR: "USER_CLEAR",
  USER_UNDO_CLEAR: "USER_UNDO_CLEAR",
  USER_END_AND_SAVE: "USER_END_AND_SAVE",
  ACK_ENDED: "ACK_ENDED",
  CALL_ENDED: "CALL_ENDED",
  SAVE_RESULT: "SAVE_RESULT",
  STALE: "STALE",
  STORAGE_WIPED: "STORAGE_WIPED",
  SETTINGS_CHANGED: "SETTINGS_CHANGED",
  SESSION_RESTORED: "SESSION_RESTORED",
});

export const EFFECT = Object.freeze({
  START_CAPTURE: "START_CAPTURE",
  STOP_CAPTURE: "STOP_CAPTURE",
  FLUSH: "FLUSH",
  SEAL_STRATEGY: "SEAL_STRATEGY",
  ARM_IGNORE_UNTIL_CHANGE: "ARM_IGNORE_UNTIL_CHANGE",
  NEW_SESSION: "NEW_SESSION",
  END_SESSION: "END_SESSION",
  MARK_COMPLETE: "MARK_COMPLETE",
  RESET_STORE: "RESET_STORE",
  RESTORE_STORE: "RESTORE_STORE",
  PERSIST_PREF: "PERSIST_PREF",
  RUN_HOOK: "RUN_HOOK",
  SHOW_HINT: "SHOW_HINT",
});

const E = EVENT;
const F = EFFECT;

export function configFromSettings(settings) {
  return {
    autoStart: settings.recording.autoStart,
    captionsOffGraceMs: settings.capture.captionsOffGraceMs,
    unreadableAfterMs: settings.capture.unreadableAfterMs,
    rejoinMergeMs: settings.capture.rejoinMergeMinutes * 60_000,
  };
}

const emptyCounters = () => ({
  entries: 0,
  speakers: 0,
  last: null,
  lastEntryAt: null,
});

export function createState({ sessionId, meetingCode, platform, config, at }) {
  return {
    v: STATE_VERSION,
    sessionId,
    meetingCode,
    platform,
    title: null,
    page: "unknown",
    pageConfidence: "low",
    captions: "unknown",
    captionsRaw: "unknown",
    captionsRawAt: at,
    recorder: "ready",
    userPaused: false,
    stale: null,
    counters: emptyCounters(),
    startedAt: null,
    endedAt: null,
    endReason: null,
    saveHealth: "ok",
    saveFailures: 0,
    gaps: [],
    acknowledgedAt: null,
    wipedAt: null,
    hintShown: false,
    config,
  };
}

export const isCapturing = (s) =>
  s.page === "in-call" && s.captions === "on" && s.recorder === "capturing";

const openGap = (gaps, reason, at) =>
  gaps.some((g) => g.reason === reason && g.to === undefined)
    ? gaps
    : [...gaps, { from: at, reason }];

const closeGap = (gaps, reason, at) =>
  gaps.map((g) =>
    g.to === undefined && (reason === null || g.reason === reason)
      ? { ...g, to: at }
      : g,
  );

export function reduce(state, event) {
  switch (event.type) {
    case E.OBSERVED:
      return onObserved(state, event);
    case E.TICK:
      return onTick(state, event);
    case E.ENTRY_COMMITTED:
      return onEntryCommitted(state, event);
    case E.USER_START:
      return onUserStart(state, event);
    case E.USER_PAUSE:
      return onUserPause(state, event);
    case E.USER_RESUME:
      return onUserResume(state, event);
    case E.USER_CLEAR:
      return onUserClear(state, event);
    case E.USER_UNDO_CLEAR:
      return {
        state: { ...state, sessionId: event.sessionId },
        effects: [{ type: F.RESTORE_STORE, token: event.token }],
      };
    case E.USER_END_AND_SAVE:
      return onEndAndSave(state, event);
    case E.ACK_ENDED:
      return { state: { ...state, acknowledgedAt: event.at }, effects: [] };
    case E.CALL_ENDED:
      return state.page === "in-call"
        ? endCall(state, event.reason ?? "left", event.at)
        : none(state);
    case E.SAVE_RESULT:
      return onSaveResult(state, event);
    case E.STALE:
      return {
        state: { ...state, stale: { reason: event.reason } },
        effects: [{ type: F.SHOW_HINT, kind: "stale" }],
      };
    case E.STORAGE_WIPED:
      return {
        state: {
          ...state,
          sessionId: event.sessionId,
          counters: emptyCounters(),
          wipedAt: event.at,
        },
        effects: [
          {
            type: F.RESET_STORE,
            sessionId: event.sessionId,
            keepOld: false,
            undo: false,
          },
        ],
      };
    case E.SETTINGS_CHANGED:
      return { state: { ...state, config: event.config }, effects: [] };
    case E.SESSION_RESTORED:
      return event.paused
        ? {
            state: { ...state, recorder: "paused", userPaused: true },
            effects: [],
          }
        : none(state);
    default:
      return none(state);
  }
}

const none = (state) => ({ state, effects: [] });

function readCaptions(signals, parse) {
  const failing = parse?.health === "failing";
  if (signals.container && !failing) return "on";
  if (
    (signals.container && failing) ||
    (!signals.container && signals.captions === "on")
  )
    return "unreadable";
  return signals.captions === "off" ? "off" : "unknown";
}

function onObserved(state, ev) {
  const { signals, parse, at } = ev;
  let s = {
    ...state,
    pageConfidence: signals.confidence ?? "low",
    title: signals.title ?? state.title,
  };
  const effects = [];

  if (
    s.page === "in-call" &&
    (signals.page === "ended" ||
      signals.page === "home" ||
      signals.page === "lobby")
  ) {
    return endCall(s, signals.ended?.reason ?? "left", at);
  }

  if (signals.page === "home" || signals.page === "lobby") {
    return { state: { ...s, page: signals.page }, effects };
  }

  if (signals.page === "in-call" && s.page !== "in-call") {
    if (s.page === "ended") {
      const withinWindow = at - s.endedAt <= s.config.rejoinMergeMs;
      if (withinWindow) {
        s = {
          ...s,
          page: "in-call",
          endedAt: null,
          endReason: null,
          acknowledgedAt: null,
          gaps: closeGap(s.gaps, "rejoin", at),
        };
      } else {
        s = {
          ...createState({
            sessionId: ev.sessionId,
            meetingCode: s.meetingCode,
            platform: s.platform,
            config: s.config,
            at,
          }),
          page: "in-call",
          pageConfidence: s.pageConfidence,
          title: s.title,
        };
        effects.push({ type: F.NEW_SESSION, sessionId: s.sessionId, at });
      }
    } else {
      s = {
        ...s,
        page: "in-call",
        recorder: s.userPaused ? "paused" : "ready",
      };
      effects.push({ type: F.NEW_SESSION, sessionId: s.sessionId, at });
    }
  }

  if (s.page !== "in-call") return { state: s, effects };

  const raw = readCaptions(signals, parse);
  if (raw !== s.captionsRaw) s = { ...s, captionsRaw: raw, captionsRawAt: at };

  if (raw === "on" && s.captions !== "on") {
    s = {
      ...s,
      captions: "on",
      gaps: closeGap(closeGap(s.gaps, "captions-off", at), "unreadable", at),
    };
    if (s.recorder === "ready" && s.config.autoStart && !s.userPaused)
      s = { ...s, recorder: "capturing" };
    if (s.recorder === "capturing") {
      s = { ...s, startedAt: s.startedAt ?? at };
      effects.push({ type: F.START_CAPTURE });
    }
    effects.push({ type: F.SHOW_HINT, kind: "clear" });
  }
  return { state: s, effects };
}

function onTick(state, { at }) {
  if (state.page !== "in-call") return none(state);
  const { captionsRaw: raw, captions, config } = state;
  const waited = at - state.captionsRawAt;
  const effects = [];
  let s = state;

  if (
    raw === "unreadable" &&
    captions !== "unreadable" &&
    waited >= config.unreadableAfterMs
  ) {
    s = {
      ...s,
      captions: "unreadable",
      gaps: openGap(closeGap(s.gaps, "captions-off", at), "unreadable", at),
    };
    effects.push({ type: F.FLUSH }, { type: F.STOP_CAPTURE });
  } else if (
    (raw === "off" || raw === "unknown") &&
    captions !== "off" &&
    waited >= config.captionsOffGraceMs
  ) {
    const hadCaptions = captions === "on" || captions === "unreadable";
    s = { ...s, captions: "off", gaps: closeGap(s.gaps, "unreadable", at) };
    if (hadCaptions) {
      s = { ...s, gaps: openGap(s.gaps, "captions-off", at) };
      effects.push({ type: F.FLUSH }, { type: F.STOP_CAPTURE });
    }
  }

  if (s.captions === "off" && !s.hintShown && at - s.captionsRawAt >= 10_000) {
    s = { ...s, hintShown: true };
    effects.push({ type: F.SHOW_HINT, kind: "captions-off" });
  }
  return { state: s, effects };
}

function onEntryCommitted(state, { counters, at }) {
  const first = state.counters.entries === 0 && counters.entries > 0;
  return {
    state: { ...state, counters: { ...counters, lastEntryAt: at } },
    effects: first ? [{ type: F.RUN_HOOK, name: "onMeetingStart" }] : [],
  };
}

function onUserStart(state, { at }) {
  if (state.page !== "in-call" || state.recorder !== "ready")
    return none(state);
  let s = { ...state, recorder: "capturing" };
  const effects = [];
  if (s.captions === "on") {
    s = { ...s, startedAt: s.startedAt ?? at };
    effects.push({ type: F.START_CAPTURE });
  }
  return { state: s, effects };
}

function onUserPause(state, { at }) {
  if (state.page !== "in-call" || state.recorder === "paused")
    return none(state);
  return {
    state: {
      ...state,
      recorder: "paused",
      userPaused: true,
      gaps: openGap(state.gaps, "paused", at),
    },
    effects: [
      { type: F.FLUSH },
      { type: F.SEAL_STRATEGY },
      { type: F.STOP_CAPTURE },
      { type: F.PERSIST_PREF, paused: true, at },
    ],
  };
}

function onUserResume(state, { at }) {
  if (state.page !== "in-call" || state.recorder !== "paused")
    return none(state);
  let s = {
    ...state,
    recorder: "capturing",
    userPaused: false,
    gaps: closeGap(state.gaps, "paused", at),
  };
  const effects = [
    { type: F.ARM_IGNORE_UNTIL_CHANGE },
    { type: F.PERSIST_PREF, paused: false, at },
  ];
  if (s.captions === "on") {
    s = { ...s, startedAt: s.startedAt ?? at };
    effects.push({ type: F.START_CAPTURE });
  }
  return { state: s, effects };
}

function onUserClear(state, ev) {
  return {
    state: {
      ...state,
      sessionId: ev.sessionId,
      counters: emptyCounters(),
      wipedAt: null,
    },
    effects: [
      {
        type: F.RESET_STORE,
        sessionId: ev.sessionId,
        token: ev.token,
        keepOld: true,
        undo: true,
      },
    ],
  };
}

function onEndAndSave(state, { at }) {
  if (state.page !== "in-call") return none(state);
  return {
    state: {
      ...state,
      recorder: "paused",
      userPaused: true,
      gaps: openGap(state.gaps, "paused", at),
    },
    effects: [
      { type: F.FLUSH },
      { type: F.SEAL_STRATEGY },
      { type: F.STOP_CAPTURE },
      { type: F.MARK_COMPLETE, at },
      { type: F.PERSIST_PREF, paused: true, at },
    ],
  };
}

function endCall(state, reason, at) {
  return {
    state: {
      ...state,
      page: "ended",
      endedAt: at,
      endReason: reason,
      captions: "unknown",
      captionsRaw: "unknown",
      captionsRawAt: at,
      gaps: openGap(closeGap(state.gaps, null, at), "rejoin", at),
    },
    effects: [
      { type: F.FLUSH },
      { type: F.STOP_CAPTURE },
      { type: F.END_SESSION, reason, at },
      { type: F.RUN_HOOK, name: "onMeetingEnd" },
    ],
  };
}

function onSaveResult(state, { ok, error }) {
  if (ok)
    return {
      state: { ...state, saveHealth: "ok", saveFailures: 0 },
      effects: [],
    };
  if (error?.kind === "context-invalidated") {
    return {
      state: { ...state, stale: { reason: "orphaned" } },
      effects: [{ type: F.SHOW_HINT, kind: "stale" }],
    };
  }
  if (error?.kind === "quota")
    return { state: { ...state, saveHealth: "quota" }, effects: [] };
  const failures = state.saveFailures + 1;
  return {
    state: {
      ...state,
      saveFailures: failures,
      saveHealth: failures < 3 ? "retrying" : "failing",
    },
    effects: [],
  };
}
