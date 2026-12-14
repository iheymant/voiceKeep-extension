import { h } from "../../shared/utils/dom.js";
import { t, tOr } from "../../shared/i18n.js";
import { listExporters } from "../../export/registry.js";

export function createExportMenu(defaultFormat) {
  const exporters = listExporters();
  const select = h(
    "select",
    { id: "format-select", "aria-label": t("format.label") },
    exporters.map((e) =>
      h(
        "option",
        { value: e.id, selected: e.id === defaultFormat },
        tOr(`exporter.${e.id}`, e.label),
      ),
    ),
  );
  return { element: select, value: () => select.value };
}
