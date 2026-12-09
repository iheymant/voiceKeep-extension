import { h } from "../../shared/utils/dom.js";
import { BANNERS } from "../../core/copy.js";

export function renderBanners(banners, { onDismiss }) {
  return banners.map((b) =>
    h(
      "div",
      {
        class: `banner banner-${b.tone}`,
        role: b.tone === "error" ? "alert" : "status",
      },
      h("span", {}, BANNERS[b.id] ?? b.id),
      b.key &&
        h(
          "button",
          { type: "button", class: "link", onclick: () => onDismiss(b.key) },
          "Dismiss",
        ),
    ),
  );
}
