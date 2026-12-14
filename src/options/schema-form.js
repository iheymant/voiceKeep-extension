import { h } from "../shared/utils/dom.js";
import { t, tOr, languageList } from "../shared/i18n.js";
import { GROUPS } from "../core/settings-schema.js";
import { coerce, getPath } from "../core/settings-core.js";

const groupTitle = (id) => GROUPS[id] ?? id;

function sections(schema) {
  const out = new Map();
  for (const def of schema) {
    const title = groupTitle(def.group);
    if (!out.has(title)) out.set(title, []);
    out.get(title).push(def);
  }
  return [...out.entries()];
}

// The words for every setting live in src/locales/en.js as "settings.<key>.label" and ".help".
// The label in the schema is only the fallback for a setting nobody has written text for yet.
const labelOf = (def) => tOr(`settings.${def.key}.label`, def.label);
const helpOf = (def) =>
  def.help ? tOr(`settings.${def.key}.help`, def.help) : null;
const unitOf = (def) =>
  def.unit ? tOr(`settings.unit.${def.unit}`, def.unit) : "";
const groupLabel = (title) =>
  tOr(`settings.group.${title.toLowerCase()}`, title);

function optionLabel(def, value) {
  if (def.key === "appearance.language" && value !== "auto")
    return languageList().find((l) => l.code === value)?.name ?? value;
  return tOr(`settings.${def.key}.option.${value}`, value);
}

function describeLimits(def) {
  const v = def.validate ?? {};
  if (v.min !== undefined && v.max !== undefined)
    return def.unit
      ? t("settings.limit.range", { min: v.min, max: v.max, unit: unitOf(def) })
      : t("settings.limit.rangeNoUnit", { min: v.min, max: v.max });
  if (v.maxLength) return t("settings.limit.maxLength", { max: v.maxLength });
  return t("settings.limit.invalid");
}

function control(def, value, { onChange, onInvalid }) {
  const id = `s-${def.key}`;
  const commit = (raw) => {
    const result = coerce(def, raw);
    if (!result.valid) return onInvalid(def, describeLimits(def));
    onChange(def.key, result.value);
  };
  switch (def.type) {
    case "boolean":
      return h("input", {
        id,
        type: "checkbox",
        checked: value,
        onchange: (e) => commit(e.target.checked),
      });
    case "enum":
      return h(
        "select",
        { id, onchange: (e) => commit(e.target.value) },
        (def.validate?.options ?? []).map((o) =>
          h("option", { value: o, selected: o === value }, optionLabel(def, o)),
        ),
      );
    case "int":
    case "number":
      return h("input", {
        id,
        type: "number",
        value,
        min: def.validate?.min,
        max: def.validate?.max,
        step: def.type === "int" ? 1 : "any",
        onchange: (e) => commit(e.target.value),
      });
    default:
      return h("input", {
        id,
        type: def.type === "secret" ? "password" : "text",
        value,
        onchange: (e) => commit(e.target.value),
      });
  }
}

export function renderForm({
  schema,
  values,
  showAdvanced,
  errors,
  onChange,
  onReset,
  onInvalid,
}) {
  const visible = (def) =>
    def.level !== "hidden" &&
    (showAdvanced || def.level !== "advanced") &&
    (!def.visibleWhen ||
      getPath(values, def.visibleWhen.key) === def.visibleWhen.equals);

  return sections(schema).map(([title, defs]) => {
    const shown = defs.filter(visible);
    if (!shown.length) return null;
    const changed = shown.filter((d) => getPath(values, d.key) !== d.default);
    return h(
      "section",
      { class: "settings-group", "aria-labelledby": `g-${title}` },
      h(
        "div",
        { class: "group-head" },
        h("h2", { id: `g-${title}` }, groupLabel(title)),
        changed.length > 0 &&
          h(
            "button",
            {
              type: "button",
              class: "link",
              onclick: () => onReset(shown.map((d) => d.key)),
            },
            t("settings.resetGroup", { group: groupLabel(title) }),
          ),
      ),
      shown.map((def) => {
        const value = getPath(values, def.key);
        const isDefault = value === def.default;
        const isBool = def.type === "boolean";
        return h(
          "div",
          {
            class: `field${isBool ? " field-bool" : ""}`,
            dataset: { key: def.key },
          },
          isBool
            ? h(
                "label",
                { for: `s-${def.key}` },
                control(def, value, { onChange, onInvalid }),
                h("span", {}, labelOf(def)),
              )
            : h(
                "label",
                { for: `s-${def.key}` },
                labelOf(def),
                def.unit && h("span", { class: "muted" }, ` (${unitOf(def)})`),
              ),
          !isBool && control(def, value, { onChange, onInvalid }),
          helpOf(def) && h("p", { class: "muted help" }, helpOf(def)),
          def.applies &&
            def.applies !== "live" &&
            h(
              "p",
              { class: "muted help" },
              def.applies === "reload"
                ? t("settings.applies.reload")
                : t("settings.applies.nextSession"),
            ),
          errors[def.key] &&
            h("p", { class: "error", role: "alert" }, errors[def.key]),
          !isDefault &&
            h(
              "button",
              {
                type: "button",
                class: "link",
                onclick: () => onReset([def.key]),
              },
              t("settings.resetDefault"),
            ),
        );
      }),
    );
  });
}
