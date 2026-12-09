const pad = (n) => String(n).padStart(2, "0");

export function formatClock(ms) {
  return new Date(ms).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function formatDate(ms) {
  return new Date(ms).toLocaleDateString("en-GB", {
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
  if (h) return `${h}h ${pad(m)}m`;
  if (m) return `${m}m ${pad(s)}s`;
  return `${s}s`;
}

export function formatElapsed(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

export function filenameStamp(ms) {
  const d = new Date(ms);
  const day = pad(d.getDate());
  const month = d.toLocaleDateString("en-GB", { month: "short" });
  const time = formatClock(ms).replace(":", "").replace(" ", "");
  return `${day}-${month}-${d.getFullYear()}_${time}`;
}
