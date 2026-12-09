import { htmlExporter } from "./formats/html-exporter.js";
import { txtExporter } from "./formats/txt-exporter.js";
import { clipboardExporter } from "./formats/clipboard-exporter.js";
import { pdfExporter } from "./formats/pdf-exporter.js";

const EXPORTERS = [htmlExporter, txtExporter, clipboardExporter, pdfExporter];

const byId = new Map(EXPORTERS.map((e) => [e.id, e]));

export const listExporters = ({ enabledOnly = true } = {}) =>
  EXPORTERS.filter((e) => !enabledOnly || e.enabled);
export const getExporter = (id) => byId.get(id) ?? null;
