import { h } from "../../shared/utils/dom.js";
import { t } from "../../shared/i18n.js";
import { bannerText } from "../../core/copy.js";

export function renderBanners(banners, { onDismiss }) {
  return banners.map((b) =>
    h(
      "div",
      {
        class: `banner banner-${b.tone}`,
        role: b.tone === "error" ? "alert" : "status",
      },
      h("span", {}, bannerText(b.id, t)),
      b.key &&
        h(
          "button",
          { type: "button", class: "link", onclick: () => onDismiss(b.key) },
          t("banner.dismiss"),
        ),
    ),
  );
}
