import { MSG, makeRequest } from "../core/protocol.js";
import { uuid } from "../shared/utils/ids.js";
import { isContextInvalidated } from "../shared/storage.js";

export function createWorkerLink({ getSnapshot, logger }) {
  let port = null;
  let delay = 500;
  let closed = false;
  let retryTimer = null;

  const request = (type, payload) => makeRequest(type, payload, { id: uuid(), at: Date.now() });

  function connect() {
    if (closed || isContextInvalidated()) return;
    try {
      port = chrome.runtime.connect({ name: "vk-tab" });
    } catch (err) {
      logger.debug("could not connect to the worker:", err.message);
      return schedule();
    }
    port.onDisconnect.addListener(() => {
      port = null;
      schedule();
    });
    const snapshot = getSnapshot();
    if (snapshot) post(MSG.TAB_ANNOUNCE, { snapshot });
    delay = 500;
  }

  function schedule() {
    if (closed || isContextInvalidated()) return;
    clearTimeout(retryTimer);
    retryTimer = setTimeout(connect, delay);
    delay = Math.min(delay * 2, 5000);
  }

  function post(type, payload) {
    if (!port) return false;
    try {
      port.postMessage(request(type, payload));
      return true;
    } catch {
      return false;
    }
  }

  connect();
  return {
    publish: (snapshot) => post(MSG.TAB_STATE_CHANGED, { snapshot }),
    ended: (payload) => post(MSG.TAB_ENDED, payload),
    close() {
      closed = true;
      clearTimeout(retryTimer);
      try {
        port?.disconnect();
      } catch {
      }
    },
  };
}
