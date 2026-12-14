import {
  MSG,
  ERR,
  validateRequest,
  okResponse,
  errResponse,
} from "../core/protocol.js";
import { getSettings, onSettingsChanged } from "../shared/settings.js";
import { CONTENT_SCHEMA } from "../features/settings.js";
import { createLogger, initLogger } from "../shared/logger.js";
import { setLanguage } from "../shared/i18n.js";
import { isContextInvalidated } from "../shared/storage.js";
import { detectAdapter } from "./platforms/registry.js";
import { createSession } from "./session.js";
import { createWorkerLink } from "./worker-link.js";

const logger = createLogger("content");
const WATCH_URL_EVERY_MS = 1500;

async function main() {
  await initLogger();

  const adapter = detectAdapter(location);
  if (!adapter) {
    logger.debug("no platform adapter for", location.hostname);
    return;
  }

  const version = chrome.runtime.getManifest().version;
  let settings = await getSettings(CONTENT_SCHEMA);
  setLanguage(settings.appearance.language);
  let session = null;
  let orphaned = false;

  const idleId = `idle:${crypto.randomUUID()}`;
  const idleSnapshot = () => ({
    v: 1,
    sessionId: idleId,
    recordId: null,
    platform: adapter.id,
    meetingCode: null,
    page: "home",
    pageConfidence: "high",
    captions: "unknown",
    recorder: "ready",
    capturing: false,
    title: null,
    counters: { entries: 0, speakers: 0, last: null, lastEntryAt: null },
    startedAt: null,
    endedAt: null,
    endReason: null,
    saveHealth: "ok",
    acknowledgedAt: null,
    wipedAt: null,
    stale: null,
    parse: "ok",
    gaps: [],
    lastCaption: null,
    meta: {},
    undo: null,
    at: Date.now(),
  });

  const link = createWorkerLink({
    getSnapshot: () => session?.getSnapshot() ?? idleSnapshot(),
    logger,
  });

  function syncSession() {
    const code = adapter.getMeetingCode(location);
    if (code === (session?.meetingCode ?? null)) return;

    const old = session;
    session = null;
    old
      ?.destroy("navigated")
      .catch((err) => logger.error("session close failed:", err));
    if (!code) {
      if (!old) link.publish(idleSnapshot());
      return;
    }

    logger.info(`starting session for ${adapter.id}/${code}`);
    session = createSession({
      adapter,
      meetingCode: code,
      settings,
      logger,
      link,
      version,
    });
  }

  syncSession();
  const urlTimer = setInterval(() => {
    if (isContextInvalidated()) {
      if (!orphaned) {
        orphaned = true;
        logger.warn(
          "extension context invalidated; reload this tab to resume capture",
        );
        session?.markStale("orphaned");
      }
      clearInterval(urlTimer);
      return;
    }
    syncSession();
  }, WATCH_URL_EVERY_MS);
  window.addEventListener("popstate", syncSession);

  onSettingsChanged((next) => {
    settings = next;
    setLanguage(next.appearance.language);
    session?.applySettings(next);
  }, CONTENT_SCHEMA);

  // Best-effort final save. Async writes may not finish during unload; the debounced save
  // and the visibilitychange save are what actually protect the data.
  window.addEventListener("pagehide", () => {
    session?.flush();
    const snap = session?.getSnapshot();
    if (snap)
      link.ended({
        sessionId: snap.sessionId,
        reason: "navigated",
        unloading: true,
      });
    else
      link.ended({ sessionId: idleId, reason: "navigated", unloading: true });
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) link.publish(session?.getSnapshot() ?? idleSnapshot());
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) session?.flush();
  });

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    const valid = validateRequest(message);
    if (!valid.ok) {
      if (message?.v !== undefined)
        sendResponse(errResponse(message.id ?? "", valid.code, valid.message));
      return false;
    }

    const reply = async () => {
      switch (message.type) {
        case MSG.TAB_PROBE:
          return okResponse(message.id, {
            nonce: message.payload.nonce,
            sessionId: session?.getSnapshot().sessionId ?? null,
            code: session?.meetingCode ?? null,
          });
        case MSG.TAB_FLUSH_NOW:
          await session?.flush();
          return okResponse(message.id);
        default:
          if (!message.type.startsWith("session/")) return null;
          if (!session)
            return errResponse(
              message.id,
              ERR.NO_SESSION,
              "no meeting in this tab",
            );
          return session.handle(message);
      }
    };
    reply()
      .then((r) => r && sendResponse(r))
      .catch((err) => {
        logger.error(`handling ${message.type} failed:`, err);
        sendResponse(errResponse(message.id, ERR.INTERNAL, err.message));
      });
    return true;
  });
}

main().catch((err) => logger.error("failed to start:", err));
