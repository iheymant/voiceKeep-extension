import { buildExportModel } from "../core/export-model.js";
import { defaultsOf } from "../core/settings-core.js";
import { BASE_SCHEMA } from "../core/settings-schema.js";
import { t } from "../shared/i18n.js";
import { getPlatform } from "../shared/platforms.js";
import {
  formatClock,
  formatDate,
  formatDuration,
} from "../shared/utils/time.js";
import { buildFilename } from "../shared/utils/filename.js";
import { runExportHooks } from "../features/index.js";
import { getExporter } from "./registry.js";
import { DOC_ACTIONS } from "./formats/html-exporter.js";

export { listExporters, getExporter } from "./registry.js";

const DEFAULTS = defaultsOf(BASE_SCHEMA).export;

// While the title or footer is still the built-in default, show it in the user's language.
// A text the user typed themselves is never touched.
const localizedDefaults = (exportSettings) => ({
  ...exportSettings,
  headerTitleTemplate:
    exportSettings.headerTitleTemplate === DEFAULTS.headerTitleTemplate
      ? t("doc.titleDefault")
      : exportSettings.headerTitleTemplate,
  footerText:
    exportSettings.footerText === DEFAULTS.footerText
      ? t("doc.footerDefault")
      : exportSettings.footerText,
});

export async function exportTranscript(
  formatId,
  transcript,
  { settings, logger = console, loadText } = {},
) {
  const exporter = getExporter(formatId);
  if (!exporter) throw new Error(`Unknown export format "${formatId}"`);
  if (!exporter.enabled)
    throw new Error(`Export format "${exporter.label}" is not available yet`);

  const platformLabel = getPlatform(transcript.platform).label;
  const tokens = {
    platform: platformLabel,
    title: transcript.title,
    code: transcript.meetingId,
    date: formatDate(transcript.startedAt),
    time: formatClock(transcript.startedAt),
    duration: formatDuration(
      Math.max(0, transcript.endedAt - transcript.startedAt),
    ),
    participants: String(transcript.participants.length),
    entries: String(transcript.entries.length),
    generated: formatDate(Date.now()),
  };
  const model = buildExportModel(transcript, {
    ...localizedDefaults(settings.export),
    gapLabels: {
      paused: t("gap.paused"),
      "captions-off": t("gap.captions-off"),
      unreadable: t("gap.unreadable"),
    },
    tokens,
    platformLabel,
    docActions: exporter.id === "html" ? DOC_ACTIONS : [],
  });
  runExportHooks(model, { transcript: model.transcript, settings, logger });

  const filename = buildFilename(
    model.transcript,
    exporter.fileExtension,
    settings.export.filenameTemplate,
  );
  const fileBase = filename.replace(/\.[^.]+$/, "");

  const output = await (exporter.contract === 1
    ? exporter.export(model.transcript, settings.export)
    : exporter.export(model, { loadText, fileBase }));

  const mimeType = exporter.mimeType ?? "text/plain";
  if (exporter.delivery === "clipboard")
    return { delivery: "clipboard", text: String(output), mimeType };
  const blob =
    output instanceof Blob
      ? output
      : new Blob([output], { type: `${mimeType};charset=utf-8` });
  return {
    delivery: exporter.delivery ?? "file",
    blob,
    mimeType,
    filename: buildFilename(
      model.transcript,
      exporter.fileExtension,
      settings.export.filenameTemplate,
    ),
  };
}
