import { h } from "../../shared/utils/dom.js";
import { listExporters } from "../../export/registry.js";

export function createExportMenu(defaultFormat) {
  const exporters = listExporters();
  const select = h(
    "select",
    { id: "format-select", "aria-label": "Download format" },
    exporters.map((e) =>
      h("option", { value: e.id, selected: e.id === defaultFormat }, e.label),
    ),
  );
  return { element: select, value: () => select.value };
}
