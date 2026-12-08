import { renderText } from "./txt-exporter.js";

export const clipboardExporter = {
  id: "clipboard-text",
  label: "Copy as text",
  enabled: true,
  delivery: "clipboard",
  contract: 2,
  mimeType: "text/plain",
  export: (model) => renderText(model),
};
