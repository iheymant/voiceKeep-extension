import {
  MSG,
  ERR,
  validateRequest,
  okResponse,
  errResponse,
} from "../core/protocol.js";
import { createLogger, initLogger } from "../shared/logger.js";
import { getSettings } from "../shared/settings.js";
import { WORKER_HANDLERS } from "../features/worker-registry.js";
import { createRegistry } from "./registry.js";
import { createBadge } from "./badge.js";
import { registerLifecycle, loadUpdatedAt } from "./lifecycle.js";

const logger = createLogger("background");
initLogger();

let updatedAt = 0;
const badge = createBadge({ getSettings });
const registry = createRegistry({
  logger,
  getUpdatedAt: () => updatedAt,
  onChange: (entries) =>
    badge
      .update(entries)
      .catch((err) => logger.warn("badge update failed:", err.message)),
});

// Listeners must be registered synchronously at top level so a cold-started worker catches the event that woke it.
registerLifecycle({ logger, registry, setUpdatedAt: (at) => (updatedAt = at) });

chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "vk-tab") registry.attachPort(port);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const valid = validateRequest(message);
  if (!valid.ok) {
    if (message?.v !== undefined)
      sendResponse(errResponse(message.id ?? "", valid.code, valid.message));
    return false;
  }
  const { id, type, payload } = message;

  const reply = async () => {
    switch (type) {
      case MSG.REGISTRY_REFRESH:
        await registry.verifyAll();
        return okResponse(id, { entries: registry.list() });
      case MSG.REGISTRY_ACK_ENDED:
        registry.ack(payload.sessionId);
        return okResponse(id);
      case MSG.FEATURE_REQUEST: {
        const handler =
          WORKER_HANDLERS[`${payload.featureId}/${payload.action}`];
        if (!handler)
          return errResponse(
            id,
            ERR.UNKNOWN_TYPE,
            `${payload.featureId}/${payload.action}`,
          );
        return okResponse(id, (await handler(payload.data, sender)) ?? {});
      }
      default:
        return null;
    }
  };
  reply()
    .then((r) => r && sendResponse(r))
    .catch((err) => {
      logger.error(`handling ${type} failed:`, err);
      sendResponse(errResponse(id, ERR.INTERNAL, err.message));
    });
  return true;
});

(async () => {
  updatedAt = await loadUpdatedAt();
  await registry.restore();
})();
