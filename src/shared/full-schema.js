import { withEnumOptions } from "../core/settings-core.js";
import { CONTENT_SCHEMA } from "../features/settings.js";
import { listExporters } from "../export/registry.js";

export const FULL_SCHEMA = withEnumOptions(
  CONTENT_SCHEMA,
  "export.defaultFormat",
  listExporters()
    .filter((e) => e.delivery === "file")
    .map((e) => e.id),
);
