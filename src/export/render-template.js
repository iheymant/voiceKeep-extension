import { escapeHtml } from "../shared/utils/text.js";

export function renderTemplate(template, vars) {
  return template.replace(
    /\{\{\{\s*(\w+)\s*\}\}\}|\{\{\s*(\w+)\s*\}\}/g,
    (_, raw, escaped) =>
      raw ? String(vars[raw] ?? "") : escapeHtml(vars[escaped] ?? ""),
  );
}
