export const cleanText = (text) => String(text ?? "").replace(/\s+/g, " ").trim();

export const joinText = (...parts) => parts.map(cleanText).filter(Boolean).join(" ");

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
