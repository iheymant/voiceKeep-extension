import { h } from "../../shared/utils/dom.js";
import { getPlatform } from "../../shared/platforms.js";
import { formatDateTime, formatDuration } from "../../shared/utils/time.js";
import { LIST } from "../../core/copy.js";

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
    live && "Live",
    summary.status === "interrupted" && LIST.recovered,
    !live && !summary.exportedAt && "Not downloaded",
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
      ` · ${formatDateTime(summary.startedAt)} · ${formatDuration(summary.endedAt - summary.startedAt)} · ${summary.entryCount} ${summary.entryCount === 1 ? "Message" : "Messages"}`,
    ),
    tags.length > 0 && h("p", { class: "meeting-tags" }, tags.join(" · ")),
    confirming
      ? h(
          "div",
          {
            class: "card-actions",
            role: "group",
            "aria-label": "Confirm delete",
          },
          h("span", { class: "muted" }, "Delete this transcript?"),
          h(
            "button",
            {
              type: "button",
              class: "btn btn-danger",
              "data-id": `confirm-${summary.id}`,
              onclick: () => onConfirmDelete(summary.id),
            },
            "Delete",
          ),
          h(
            "button",
            { type: "button", class: "btn", onclick: onCancelDelete },
            "Keep",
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
            "Download",
          ),
          h(
            "button",
            {
              type: "button",
              class: "btn",
              disabled: live,
              onclick: () => onAskDelete(summary.id),
            },
            "Delete",
          ),
        ),
  );
}
