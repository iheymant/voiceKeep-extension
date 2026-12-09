export const PROTOCOL_VERSION = 1;

export const MSG = Object.freeze({
  SESSION_GET: "session/get",
  SESSION_START: "session/start",
  SESSION_PAUSE: "session/pause",
  SESSION_RESUME: "session/resume",
  SESSION_END_AND_SAVE: "session/end-and-save",
  SESSION_CLEAR: "session/clear",
  SESSION_UNDO_CLEAR: "session/undo-clear",
  SESSION_SAVE_NOW: "session/save-now",
  SESSION_DIAGNOSTICS: "session/diagnostics",
  REGISTRY_REFRESH: "registry/refresh",
  REGISTRY_ACK_ENDED: "registry/ack-ended",
  TAB_ANNOUNCE: "tab/announce",
  TAB_STATE_CHANGED: "tab/state-changed",
  TAB_ENDED: "tab/ended",
  TAB_PROBE: "tab/probe",
  TAB_FLUSH_NOW: "tab/flush-now",
  FEATURE_INVOKE: "feature/invoke",
  FEATURE_REQUEST: "feature/request",
});

export const ERR = Object.freeze({
  NO_RECEIVER: "no-receiver",
  NO_SESSION: "no-session",
  TIMEOUT: "timeout",
  UNSUPPORTED_VERSION: "unsupported-version",
  INVALID_PAYLOAD: "invalid-payload",
  STALE_CONTEXT: "stale-context",
  STORAGE_FULL: "storage-full",
  NOT_ALLOWED: "not-allowed",
  UNKNOWN_TYPE: "unknown-type",
  INTERNAL: "internal",
});

export const TIMEOUT_MS = Object.freeze({
  [MSG.SESSION_GET]: 1500,
  [MSG.SESSION_START]: 1500,
  [MSG.SESSION_PAUSE]: 1500,
  [MSG.SESSION_RESUME]: 1500,
  [MSG.SESSION_END_AND_SAVE]: 3000,
  [MSG.SESSION_CLEAR]: 3000,
  [MSG.SESSION_UNDO_CLEAR]: 3000,
  [MSG.SESSION_SAVE_NOW]: 3000,
  [MSG.SESSION_DIAGNOSTICS]: 1500,
  [MSG.REGISTRY_REFRESH]: 3000,
  [MSG.REGISTRY_ACK_ENDED]: 1500,
  [MSG.TAB_ANNOUNCE]: 1500,
  [MSG.TAB_STATE_CHANGED]: 1500,
  [MSG.TAB_ENDED]: 1500,
  [MSG.TAB_PROBE]: 800,
  [MSG.TAB_FLUSH_NOW]: 3000,
  [MSG.FEATURE_INVOKE]: 30000,
  [MSG.FEATURE_REQUEST]: 30000,
});

/** State-changing commands. The receiver ignores a repeated id for 30 s so a retry cannot apply twice. */
export const COMMANDS = Object.freeze(
  new Set([
    MSG.SESSION_START,
    MSG.SESSION_PAUSE,
    MSG.SESSION_RESUME,
    MSG.SESSION_END_AND_SAVE,
    MSG.SESSION_CLEAR,
    MSG.SESSION_UNDO_CLEAR,
  ]),
);

export const DEDUPE_WINDOW_MS = 30_000;

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const str = (v) => typeof v === "string" && v.length > 0;

const VALIDATORS = {
  [MSG.SESSION_UNDO_CLEAR]: (p) => str(p.undoToken),
  [MSG.REGISTRY_ACK_ENDED]: (p) => str(p.sessionId),
  [MSG.TAB_PROBE]: (p) => str(p.nonce),
  [MSG.TAB_FLUSH_NOW]: (p) => p.reason === "update" || p.reason === "shutdown",
  [MSG.TAB_ANNOUNCE]: (p) => isObj(p.snapshot) && str(p.snapshot.sessionId),
  [MSG.TAB_STATE_CHANGED]: (p) =>
    isObj(p.snapshot) && str(p.snapshot.sessionId),
  [MSG.TAB_ENDED]: (p) => str(p.sessionId),
  [MSG.FEATURE_INVOKE]: (p) => str(p.featureId) && str(p.action),
  [MSG.FEATURE_REQUEST]: (p) => str(p.featureId) && str(p.action),
};

export function makeRequest(type, payload, { id, at }) {
  return { v: PROTOCOL_VERSION, type, id, payload: payload ?? {}, sentAt: at };
}

export const okResponse = (id, data = {}) => ({
  v: PROTOCOL_VERSION,
  id,
  ok: true,
  data,
});

export const errResponse = (id, code, message, retryable = false) => ({
  v: PROTOCOL_VERSION,
  id,
  ok: false,
  error: { code, message, retryable },
});

export function validateRequest(msg) {
  if (!isObj(msg) || typeof msg.type !== "string")
    return { ok: false, code: ERR.UNKNOWN_TYPE, message: "not a request" };
  if (msg.v !== PROTOCOL_VERSION) {
    return {
      ok: false,
      code: ERR.UNSUPPORTED_VERSION,
      message: `expected v${PROTOCOL_VERSION}, got ${msg.v}`,
    };
  }
  if (!Object.values(MSG).includes(msg.type))
    return { ok: false, code: ERR.UNKNOWN_TYPE, message: msg.type };
  if (!str(msg.id))
    return { ok: false, code: ERR.INVALID_PAYLOAD, message: "missing id" };
  const payload = msg.payload ?? {};
  if (!isObj(payload))
    return {
      ok: false,
      code: ERR.INVALID_PAYLOAD,
      message: "payload must be an object",
    };
  const check = VALIDATORS[msg.type];
  if (check && !check(payload))
    return {
      ok: false,
      code: ERR.INVALID_PAYLOAD,
      message: `bad payload for ${msg.type}`,
    };
  return { ok: true };
}
