import { h } from "../shared/utils/dom.js";
import { t, currentMeta } from "../shared/i18n.js";
import * as storage from "../shared/storage.js";
import { meetingKey } from "../shared/constants.js";
import {
  listMeetings,
  deleteAllMeetings,
} from "../shared/meeting-repository.js";
import { triggerDownload } from "../shared/utils/download.js";

const QUOTA = 10 * 1024 * 1024;
const mb = (bytes) => {
  const locale = currentMeta().locale;
  const number = (n, digits) =>
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(n);
  return bytes < 1024 * 1024
    ? `${number(Math.max(1, Math.round(bytes / 1024)), 0)} KB`
    : `${number(bytes / 1024 / 1024, 1)} MB`;
};

export async function renderDataPanel({ onChanged }) {
  const [usage, index] = await Promise.all([
    storage.bytesInUse(),
    listMeetings(),
  ]);
  const used = usage.used;
  const quota = usage.quota ?? QUOTA;
  const pct = Math.min(100, Math.round((used / quota) * 100));
  const status = h("p", { class: "muted", role: "status" });
  let confirming = false;
  const actions = h("div", { class: "row" });

  function drawActions() {
    actions.replaceChildren(
      h(
        "button",
        {
          type: "button",
          class: "btn",
          onclick: exportAll,
          disabled: index.length === 0,
        },
        t("data.download"),
      ),
      confirming
        ? h(
            "span",
            { class: "row" },
            h("span", {}, t("data.confirm", { count: index.length })),
            h(
              "button",
              { type: "button", class: "btn btn-danger", onclick: deleteAll },
              t("data.deleteEverything"),
            ),
            h(
              "button",
              {
                type: "button",
                class: "btn",
                onclick: () => {
                  confirming = false;
                  drawActions();
                },
              },
              t("data.keep"),
            ),
          )
        : h(
            "button",
            {
              type: "button",
              class: "btn btn-danger",
              disabled: index.length === 0,
              onclick: () => {
                confirming = true;
                drawActions();
              },
            },
            t("data.deleteAll"),
          ),
    );
  }

  async function exportAll() {
    try {
      const all = await storage.getAll();
      const meetings = index.map((s) => all[meetingKey(s.id)]).filter(Boolean);
      const blob = new Blob(
        [JSON.stringify({ exportedAt: Date.now(), index, meetings }, null, 2)],
        { type: "application/json" },
      );
      triggerDownload(blob, "VoiceKeep_all_meetings.json");
      status.textContent = t("data.downloaded", { count: meetings.length });
    } catch (err) {
      status.textContent = t("data.couldntExport", { reason: err.message });
    }
  }

  async function deleteAll() {
    try {
      await deleteAllMeetings();
      confirming = false;
      status.textContent = t("data.allDeleted");
      onChanged();
    } catch (err) {
      status.textContent = t("data.couldntDelete", { reason: err.message });
    }
  }

  drawActions();
  return h(
    "section",
    { class: "settings-group", "aria-labelledby": "g-data" },
    h("h2", { id: "g-data" }, t("data.title")),
    h(
      "p",
      {},
      t("data.summary", {
        count: index.length,
        used: mb(used),
        quota: mb(quota),
      }),
    ),
    h(
      "div",
      { class: "meter", role: "img", "aria-label": t("data.meter", { pct }) },
      h("div", { class: "meter-fill", style: `width:${pct}%` }),
    ),
    actions,
    status,
  );
}
