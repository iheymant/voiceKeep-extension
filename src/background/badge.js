import { BADGE, ATTENTION_RANK } from "../core/states.js";
import { tabState } from "../core/ui-state.js";
import { tooltipFor } from "../core/copy.js";
import { t, setLanguage } from "../shared/i18n.js";

const TONE_COLOR = {
  accent: "#3b5b7a",
  neutral: "#5f6368",
  warn: "#8a6d1f",
  ok: "#3f6b4a",
};

const quiet = () => {};

function paint(target, state, snapshot) {
  const badge = BADGE[state];
  const where = target ?? {};
  chrome.action
    .setBadgeText({ ...where, text: badge?.text ?? "" })
    .catch(quiet);
  if (badge)
    chrome.action
      .setBadgeBackgroundColor({ ...where, color: TONE_COLOR[badge.tone] })
      .catch(quiet);
  chrome.action
    .setTitle({
      ...where,
      title: tooltipFor(state, { entries: snapshot?.counters.entries ?? 0 }, t),
    })
    .catch(quiet);
}

export function createBadge({ getSettings }) {
  const painted = new Map();
  let lastLanguage = null;

  return {
    async update(entries) {
      const settings = await getSettings();
      const language = setLanguage(settings.appearance.language);
      if (language !== lastLanguage) {
        lastLanguage = language;
        painted.clear(); // repaint every tab so the hover text switches language
      }
      const now = Date.now();
      const seen = new Set();
      let worst = null;
      for (const entry of entries) {
        const { state } = tabState(entry.snapshot, { now });
        seen.add(entry.tabId);
        if (painted.get(entry.tabId) !== state) {
          painted.set(entry.tabId, state);
          paint({ tabId: entry.tabId }, state, entry.snapshot);
        }
        if (
          BADGE[state] &&
          (!worst || ATTENTION_RANK[state] > ATTENTION_RANK[worst.state])
        )
          worst = { state, snapshot: entry.snapshot };
      }
      for (const tabId of painted.keys()) {
        if (!seen.has(tabId)) {
          painted.delete(tabId);
          chrome.action.setBadgeText({ tabId, text: "" }).catch(quiet);
        }
      }
      const { ui } = settings;
      if (ui.globalBadge && worst) paint(null, worst.state, worst.snapshot);
      else paint(null, null, null);
    },
  };
}
