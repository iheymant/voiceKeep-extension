import { SELECTORS } from "./selectors.js";
import { createCaptionParser } from "./caption-parser.js";
import {
  queryFirst,
  describeSelectors,
  createRateLimitedWarn,
} from "../dom-utils.js";

export function createCaptionObserver({
  root = document,
  selectors = SELECTORS,
  settings,
  logger,
  onCaptions,
  onStatus,
  onHealth = () => {},
}) {
  const parse = createCaptionParser({ selectors, logger });
  const warn = createRateLimitedWarn(logger);
  let container = null;
  let mutationObserver = null;
  let pollTimer = null;
  let scanTimer = null;
  let detected = null;
  let health = null;

  const emitStatus = (value) => {
    if (detected === value) return;
    detected = value;
    onStatus({ captionsDetected: value });
  };

  const emitHealth = (value) => {
    if (health === value) return;
    health = value;
    onHealth({ parse: value });
  };

  function detach() {
    mutationObserver?.disconnect();
    mutationObserver = null;
    container = null;
  }

  function attach(el) {
    detach();
    container = el;
    mutationObserver = new MutationObserver(scheduleScan);
    mutationObserver.observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    logger.debug("caption container attached");
    emitStatus(true);
    scan();
  }

  function scheduleScan() {
    if (scanTimer) return;
    scanTimer = setTimeout(() => {
      scanTimer = null;
      scan();
    }, settings.capture.scanThrottleMs);
  }

  function scan() {
    if (!container) return;
    if (!container.isConnected) return poll();
    try {
      const { captions, blockCount, warnings } = parse(container);
      emitHealth(
        blockCount > 0 && captions.length === 0
          ? "failing"
          : warnings > 0
            ? "degraded"
            : "ok",
      );
      onCaptions(captions);
    } catch (err) {
      warn("scan", "failed to read captions:", err);
      emitHealth("failing");
    }
  }

  function poll() {
    const found = queryFirst(root, selectors.captionContainer, logger);
    if (found) {
      if (found !== container) attach(found);
      return;
    }
    if (container) {
      logger.debug("caption container removed");
      detach();
    }
    emitHealth("ok");
    emitStatus(false);
    warn(
      "container",
      `caption container not found, tried: ${describeSelectors(selectors.captionContainer)}`,
    );
  }

  return {
    start() {
      poll();
      pollTimer = setInterval(poll, settings.capture.pollIntervalMs);
    },
    stop() {
      clearInterval(pollTimer);
      clearTimeout(scanTimer);
      pollTimer = scanTimer = null;
      detach();
    },
  };
}
