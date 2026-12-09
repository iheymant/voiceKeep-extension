import {
  MSG,
  ERR,
  TIMEOUT_MS,
  makeRequest,
  okResponse,
  errResponse,
  PROTOCOL_VERSION,
} from "../core/protocol.js";
import { uuid } from "./utils/ids.js";

export { MSG, ERR, okResponse, errResponse, PROTOCOL_VERSION };

const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(
        () =>
          reject(Object.assign(new Error("timeout"), { code: ERR.TIMEOUT })),
        ms,
      ),
    ),
  ]);

function normalize(response, id) {
  if (!response || typeof response !== "object")
    return errResponse(id, ERR.INTERNAL, "empty response");
  if (response.ok === undefined)
    return errResponse(id, ERR.UNKNOWN_TYPE, "no handler answered");
  return response;
}

async function send(deliver, type, payload, opts = {}) {
  const request = makeRequest(type, payload, {
    id: opts.id ?? uuid(),
    at: Date.now(),
  });
  const timeoutMs = opts.timeoutMs ?? TIMEOUT_MS[type] ?? 3000;
  const attempts = opts.retry ? 2 : 1;
  let last;
  for (let i = 0; i < attempts; i++) {
    try {
      return normalize(
        await withTimeout(deliver(request), timeoutMs),
        request.id,
      );
    } catch (err) {
      const code = err.code === ERR.TIMEOUT ? ERR.TIMEOUT : ERR.NO_RECEIVER;
      last = errResponse(request.id, code, err.message, true);
    }
  }
  return last;
}

export const sendToTab = (tabId, type, payload, opts) =>
  send((req) => chrome.tabs.sendMessage(tabId, req), type, payload, opts);

export const sendToWorker = (type, payload, opts) =>
  send((req) => chrome.runtime.sendMessage(req), type, payload, opts);
