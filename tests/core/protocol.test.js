import test from "node:test";
import assert from "node:assert/strict";
import { MSG, ERR, TIMEOUT_MS, COMMANDS, makeRequest, okResponse, errResponse, validateRequest } from "../../src/core/protocol.js";

const req = (type, payload = {}) => makeRequest(type, payload, { id: "i1", at: 1 });

test("valid requests pass", () => {
  assert.deepEqual(validateRequest(req(MSG.SESSION_GET)), { ok: true });
  assert.deepEqual(validateRequest(req(MSG.SESSION_UNDO_CLEAR, { undoToken: "t" })), { ok: true });
});

test("bad envelopes are rejected with a code", () => {
  assert.equal(validateRequest(null).code, ERR.UNKNOWN_TYPE);
  assert.equal(validateRequest({ ...req(MSG.SESSION_GET), v: 2 }).code, ERR.UNSUPPORTED_VERSION);
  assert.equal(validateRequest({ ...req(MSG.SESSION_GET), type: "nope/nope" }).code, ERR.UNKNOWN_TYPE);
  assert.equal(validateRequest({ ...req(MSG.SESSION_GET), id: "" }).code, ERR.INVALID_PAYLOAD);
  assert.equal(validateRequest({ ...req(MSG.SESSION_GET), payload: [] }).code, ERR.INVALID_PAYLOAD);
});

test("payload validators", () => {
  assert.equal(validateRequest(req(MSG.SESSION_UNDO_CLEAR, {})).code, ERR.INVALID_PAYLOAD);
  assert.equal(validateRequest(req(MSG.TAB_FLUSH_NOW, { reason: "because" })).code, ERR.INVALID_PAYLOAD);
  assert.equal(validateRequest(req(MSG.TAB_ANNOUNCE, { snapshot: {} })).code, ERR.INVALID_PAYLOAD);
  assert.equal(validateRequest(req(MSG.TAB_ANNOUNCE, { snapshot: { sessionId: "s" } })).ok, true);
});

test("responses carry the version and an id", () => {
  assert.deepEqual(okResponse("i1", { a: 1 }), { v: 1, id: "i1", ok: true, data: { a: 1 } });
  assert.deepEqual(errResponse("i1", ERR.TIMEOUT, "slow", true).error, { code: "timeout", message: "slow", retryable: true });
});

test("every message has a timeout, and only state-changing ones are commands", () => {
  for (const type of Object.values(MSG)) assert.ok(TIMEOUT_MS[type] > 0, `${type} timeout`);
  assert.ok(COMMANDS.has(MSG.SESSION_CLEAR));
  assert.ok(!COMMANDS.has(MSG.SESSION_GET));
  assert.ok(!COMMANDS.has(MSG.SESSION_DIAGNOSTICS));
});
