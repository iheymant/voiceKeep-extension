import { buildSchema, withEnumOptions } from "../core/settings-core.js";
import { LANGUAGE_CODES } from "../locales/index.js";
import { FEATURES } from "./index.js";

export function featureSettingDefs(features = FEATURES) {
  return features.flatMap((f) => [
    {
      key: `features.${f.id}.enabled`,
      type: "boolean",
      default: f.enabledByDefault,
      label: f.label,
      help: f.description,
      group: "features",
      level: "basic",
      applies: "next-session",
      since: "0.2.0",
    },
    ...(f.settings ?? []).map((d) => ({
      group: "features",
      level: "basic",
      applies: "live",
      since: "0.2.0",
      ...d,
      key: `features.${f.id}.${d.key}`,
      visibleWhen: { key: `features.${f.id}.enabled`, equals: true },
    })),
  ]);
}

// The language list comes from src/locales/, so adding a language file adds it to the picker.
export const CONTENT_SCHEMA = withEnumOptions(
  buildSchema(featureSettingDefs()),
  "appearance.language",
  ["auto", ...LANGUAGE_CODES],
);
