import { h } from "../../shared/utils/dom.js";
import { t } from "../../shared/i18n.js";
import { PRIMARY_LABEL } from "../views/index.js";

export function renderStateCard({ ui, copy, view, onAction }) {
  const stats = view.stats.length
    ? h(
        "dl",
        { class: "stats" },
        view.stats.map((s) =>
          h(
            "div",
            {},
            h("dt", {}, s.label),
            h("dd", s.since ? { dataset: { since: s.since } } : {}, s.value),
          ),
        ),
      )
    : null;

  const primary =
    ui.primary &&
    h(
      "button",
      {
        type: "button",
        class: "btn btn-primary",
        "data-id": "primary",
        onclick: () => onAction(ui.primary),
      },
      PRIMARY_LABEL[ui.primary] ? t(PRIMARY_LABEL[ui.primary]) : ui.primary,
    );

  return h(
    "section",
    { class: "state-card", dataset: { state: ui.state } },
    h(
      "p",
      { class: "pill", role: "status" },
      h("span", { class: "pill-dot", "aria-hidden": "true" }),
      copy.pill,
    ),
    ...ui.chips.map(() => h("p", { class: "chip" }, t("card.otherTab"))),
    h("h2", { class: "heading", dir: "auto" }, copy.heading),
    copy.helper && h("p", { class: "muted" }, copy.helper),
    copy.tip && h("p", { class: "muted tip" }, copy.tip),
    copy.note && h("p", { class: "muted tip" }, copy.note),
    stats,
    view.caption &&
      h("p", { class: "last-caption", dir: "auto" }, view.caption),
    h(
      "div",
      { class: "controls" },
      primary,
      ...view.secondary.map((s) =>
        h(
          "button",
          {
            type: "button",
            class: "btn",
            "data-id": s.id,
            onclick: () => onAction(s.id),
          },
          s.label,
        ),
      ),
    ),
  );
}
