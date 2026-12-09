import { enabledFeatures } from "../../features/index.js";
import { formatElapsed } from "../../shared/utils/time.js";

export const meetingRow = (snap) => ({
  label: "Meeting",
  value: snap.meetingCode ?? "-",
});
export const entriesRow = (snap) => ({
  label: "Messages",
  value: String(snap.counters.entries),
});
export const speakersRow = (snap) => ({
  label: "Speakers",
  value: String(snap.counters.speakers),
});

// Elapsed ticks in the popup (popup.js reads data-since); the worker never has to publish per second.
export const elapsedRow = (snap) => ({
  label: "Elapsed",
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
