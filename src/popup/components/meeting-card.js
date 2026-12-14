import { h } from "../../shared/utils/dom.js";
import { getPlatform } from "../../shared/platforms.js";
import { formatDateTime, formatDuration } from "../../shared/utils/time.js";
import { t } from "../../shared/i18n.js";

export function renderMeetingCard(
  summary,
  {
    live,
    confirming,
    onDownload,
    onAskDelete,
    onConfirmDelete,
    onCancelDelete,
  },
) {
  const platform = getPlatform(summary.platform);
  const tags = [
    live && t("card.live"),
    summary.status === "interrupted" && t("list.recovered"),
    !live && !summary.exportedAt && t("card.notDownloaded"),
  ].filter(Boolean);

  return h(
    "li",
    { class: "meeting-card", dataset: { id: summary.id } },
    h("h3", { dir: "auto" }, summary.title),
    h(
      "p",
      { class: "meeting-meta" },
      h(
        "span",
        { class: "platform" },
        platform.icon && h("img", { src: platform.icon, alt: "" }),
        platform.label,
      ),
      ` · ${formatDateTime(summary.startedAt)} · ${formatDuration(summary.endedAt - summary.startedAt)} · ${t("card.messages", { count: summary.entryCount })}`,
    ),
    tags.length > 0 && h("p", { class: "meeting-tags" }, tags.join(" · ")),
    confirming
      ? h(
          "div",
          {
            class: "card-actions",
            role: "group",
            "aria-label": t("card.confirmGroup"),
          },
          h("span", { class: "muted" }, t("card.deleteQuestion")),
          h(
            "button",
            {
              type: "button",
              class: "btn btn-danger",
              "data-id": `confirm-${summary.id}`,
              onclick: () => onConfirmDelete(summary.id),
            },
            t("card.delete"),
          ),
          h(
            "button",
            { type: "button", class: "btn", onclick: onCancelDelete },
            t("card.keep"),
          ),
        )
      : h(
          "div",
          { class: "card-actions" },
          h(
            "button",
            {
              type: "button",
              class: "btn",
              "data-id": `download-${summary.id}`,
              onclick: () => onDownload(summary.id),
            },
            t("card.download"),
          ),
          h(
            "button",
            {
              type: "button",
              class: "btn",
              disabled: live,
              onclick: () => onAskDelete(summary.id),
            },
            t("card.delete"),
          ),
        ),
  );
}
