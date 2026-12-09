import { UNKNOWN_SPEAKER } from "../../../shared/constants.js";
import { cleanText } from "../../../shared/utils/text.js";
import { SELECTORS } from "./selectors.js";
import {
  queryAll,
  queryFirst,
  textOf,
  isHidden,
  describeSelectors,
  createRateLimitedWarn,
} from "../dom-utils.js";

export function createCaptionParser({ selectors = SELECTORS, logger }) {
  const ids = new WeakMap();
  let seq = 0;
  const warn = createRateLimitedWarn(logger);

  const blockIdFor = (el) => {
    let id = ids.get(el);
    if (!id) ids.set(el, (id = `b${++seq}`));
    return id;
  };

  return function parse(container) {
    const result = { captions: [], blockCount: 0, warnings: 0 };
    for (const el of queryAll(container, selectors.block, logger)) {
      if (isHidden(el)) continue;
      if (!textOf(el).trim()) continue;
      if (queryFirst(el, selectors.blockIgnoreMarker, logger)) continue;
      result.blockCount++;

      const speakerEl = queryFirst(el, selectors.speaker, logger);
      const textEl = queryFirst(el, selectors.text, logger);
      if (!speakerEl) {
        result.warnings++;
        warn(
          "speaker",
          `speaker name not found in caption block, tried: ${describeSelectors(selectors.speaker)}`,
        );
      }
      if (!textEl) {
        result.warnings++;
        warn(
          "text",
          `caption text not found in caption block, tried: ${describeSelectors(selectors.text)}`,
        );
        continue;
      }
      const avatarEl = queryFirst(el, selectors.avatar, logger);
      result.captions.push({
        blockId: blockIdFor(el),
        speaker: cleanText(textOf(speakerEl)) || UNKNOWN_SPEAKER,
        text: cleanText(textOf(textEl)),
        avatarUrl:
          avatarEl?.tagName === "IMG"
            ? avatarEl.currentSrc || avatarEl.src || null
            : null,
      });
    }
    return result;
  };
}
