import { t, currentMeta } from "../i18n.js";

const pad = (n) => String(n).padStart(2, "0");

// Shown to people, so they follow the language's own habits.
export function formatClock(ms) {
  const meta = currentMeta();
  return new Date(ms).toLocaleTimeString(meta.timeLocale ?? meta.locale, {
    hour: "2-digit",
    minute: "2-digit",
    ...(meta.hour12 === undefined ? {} : { hour12: meta.hour12 }),
  });
}

export function formatDate(ms) {
  const meta = currentMeta();
  return new Date(ms).toLocaleDateString(meta.dateLocale ?? meta.locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(ms) {
  return `${formatDate(ms)}, ${formatClock(ms)}`;
}

export function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return t("time.hm", { h, m: pad(m) });
  if (m) return t("time.ms", { m, s: pad(s) });
  return t("time.s", { s });
}

export function formatElapsed(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

// File names stay in English letters and digits in every language, so they are safe on any system.
export function filenameStamp(ms) {
  const d = new Date(ms);
  const day = pad(d.getDate());
  const month = d.toLocaleDateString("en-GB", { month: "short" });
  const time = d
    .toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .replace(":", "")
    .replace(" ", "");
  return `${day}-${month}-${d.getFullYear()}_${time}`;
}
