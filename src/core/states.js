export const UI_STATE = Object.freeze({
  NO_MEETING_TAB: "NO_MEETING_TAB",
  MEET_TAB_ELSEWHERE: "MEET_TAB_ELSEWHERE",
  ON_MEET_IDLE: "ON_MEET_IDLE",
  CAPTIONS_OFF: "CAPTIONS_OFF",
  READY: "READY",
  CAPTURING: "CAPTURING",
  PAUSED: "PAUSED",
  CAPTURE_BROKEN: "CAPTURE_BROKEN",
  MEETING_ENDED: "MEETING_ENDED",
  NEEDS_RELOAD: "NEEDS_RELOAD",
});

const S = UI_STATE;

export const PRIMARY_ACTION = Object.freeze({
  [S.NO_MEETING_TAB]: "open-meet",
  [S.MEET_TAB_ELSEWHERE]: "switch",
  [S.ON_MEET_IDLE]: null,
  [S.CAPTIONS_OFF]: "got-it",
  [S.READY]: "start",
  [S.CAPTURING]: "pause",
  [S.PAUSED]: "resume",
  [S.CAPTURE_BROKEN]: "copy-diagnostics",
  [S.MEETING_ENDED]: "download",
  [S.NEEDS_RELOAD]: "reload-tab",
});

export const ATTENTION_RANK = Object.freeze({
  [S.CAPTURING]: 70,
  [S.CAPTURE_BROKEN]: 60,
  [S.NEEDS_RELOAD]: 55,
  [S.CAPTIONS_OFF]: 50,
  [S.PAUSED]: 40,
  [S.READY]: 30,
  [S.MEETING_ENDED]: 20,
  [S.MEET_TAB_ELSEWHERE]: 10,
  [S.ON_MEET_IDLE]: 10,
  [S.NO_MEETING_TAB]: 0,
});

// Badge text is plain ASCII on purpose: Chrome's badge font renders other glyphs unevenly.
export const BADGE = Object.freeze({
  [S.CAPTURING]: { text: "REC", tone: "accent" },
  [S.PAUSED]: { text: "II", tone: "neutral" },
  [S.READY]: { text: "GO", tone: "neutral" },
  [S.CAPTIONS_OFF]: { text: "CC", tone: "warn" },
  [S.CAPTURE_BROKEN]: { text: "!", tone: "warn" },
  [S.MEETING_ENDED]: { text: "OK", tone: "ok" },
  [S.NEEDS_RELOAD]: { text: "UPD", tone: "warn" },
});

export const IN_CALL_STATES = Object.freeze([
  S.CAPTURING,
  S.PAUSED,
  S.READY,
  S.CAPTIONS_OFF,
  S.CAPTURE_BROKEN,
]);
