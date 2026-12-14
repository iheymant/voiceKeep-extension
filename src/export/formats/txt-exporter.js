import {
  formatClock,
  formatDateTime,
  formatDuration,
} from "../../shared/utils/time.js";
import { t } from "../../shared/i18n.js";

export function renderText(model) {
  const { header, options } = model;
  const lines = [
    header.documentTitle || header.title,
    ...(header.subtitle ? [header.subtitle] : []),
    `${header.platformLabel} | ${formatDateTime(header.startedAt)} | ${formatDuration(header.durationMs)}`,
    t("txt.participants", {
      names: header.participants.join(", ") || t("txt.noParticipants"),
    }),
    ...model.meta.map((r) => `${r.label}: ${r.value}`),
    "",
  ];
  for (const s of model.sections) lines.push(s.title, s.text, "");

  const blocks = model.items.map((item) => {
    if (item.kind === "gap") {
      const { gap } = item;
      return t("txt.gap", {
        label: gap.label,
        from: formatClock(gap.from),
        to: formatClock(gap.to),
      });
    }
    const { turn } = item;
    const stamp = options.showTimestamps
      ? `[${formatClock(turn.startTime)}] `
      : "";
    return `${stamp}${turn.speaker}\n${turn.entries.map((e) => e.text).join("\n")}`;
  });
  lines.push(blocks.join("\n\n") || t("doc.noCaptions"));
  return `${lines.join("\n")}\n`;
}

export const txtExporter = {
  id: "txt",
  label: "Plain text",
  enabled: true,
  delivery: "file",
  contract: 2,
  fileExtension: "txt",
  mimeType: "text/plain",
  export: (model) => renderText(model),
};
