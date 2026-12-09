export const cleanText = (text) =>
  String(text ?? "")
    .replace(/\s+/g, " ")
    .trim();

export const joinText = (...parts) =>
  parts.map(cleanText).filter(Boolean).join(" ");

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Long captions keep their start and their end; the middle becomes "…".
// Half-cut words at the join are dropped so it never reads "nume … ected".
export function shortenMiddle(text, head = 40, tail = 70) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= head + tail + 5) return t;
  const start = t.slice(0, head).replace(/\s+\S*$/, "");
  const end = t.slice(-tail).replace(/^\S*\s+/, "");
  return `${start} … ${end}`;
}

export function sanitizeFilename(name, fallback = "transcript") {
  return (
    String(name ?? "")
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "_")
      .trim() || fallback
  );
}

export function countWords(text) {
  const t = cleanText(text);
  return t ? t.split(" ").length : 0;
}
