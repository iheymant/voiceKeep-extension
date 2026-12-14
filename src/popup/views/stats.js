import { enabledFeatures } from "../../features/index.js";
import { t } from "../../shared/i18n.js";
import { formatElapsed } from "../../shared/utils/time.js";

export const meetingRow = (snap) => ({
  label: t("stat.meeting"),
  value: snap.meetingCode ?? "-",
});
export const entriesRow = (snap) => ({
  label: t("stat.messages"),
  value: String(snap.counters.entries),
});
export const speakersRow = (snap) => ({
  label: t("stat.speakers"),
  value: String(snap.counters.speakers),
});

// Elapsed ticks in the popup (popup.js reads data-since); the worker never has to publish per second.
export const elapsedRow = (snap) => ({
  label: t("stat.elapsed"),
  value: snap.startedAt
    ? formatElapsed(Date.now() - snap.startedAt)
    : "00:00:00",
  since: snap.startedAt,
});

export function featureRows(snap, settings) {
  return enabledFeatures(settings, "popup")
    .map((f) => f.popup?.slots?.["live-stat"]?.(snap))
    .filter(Boolean);
}
