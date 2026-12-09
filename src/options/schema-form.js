import { h } from "../shared/utils/dom.js";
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

function describeLimits(def) {
  const v = def.validate ?? {};
  if (v.min !== undefined && v.max !== undefined)
    return `Allowed: ${v.min} to ${v.max}${def.unit ? ` ${def.unit}` : ""}.`;
  if (v.maxLength)
    return `At most ${v.maxLength} characters; letters, digits and _ - . { } only.`;
  return "That value is not allowed.";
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
          h("option", { value: o, selected: o === value }, o),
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
        h("h2", { id: `g-${title}` }, title),
        changed.length > 0 &&
          h(
            "button",
            {
              type: "button",
              class: "link",
              onclick: () => onReset(shown.map((d) => d.key)),
            },
            `Reset ${title.toLowerCase()}`,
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
                h("span", {}, def.label),
              )
            : h(
                "label",
                { for: `s-${def.key}` },
                def.label,
                def.unit && h("span", { class: "muted" }, ` (${def.unit})`),
              ),
          !isBool && control(def, value, { onChange, onInvalid }),
          def.help && h("p", { class: "muted help" }, def.help),
          def.applies &&
            def.applies !== "live" &&
            h(
              "p",
              { class: "muted help" },
              def.applies === "reload"
                ? "Reload Meet tabs to apply."
                : "Applies to the next meeting.",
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
              "Reset to default",
            ),
        );
      }),
    );
  });
}
