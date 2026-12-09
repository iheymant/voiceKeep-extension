import { h } from "../shared/utils/dom.js";
import * as storage from "../shared/storage.js";
import { meetingKey } from "../shared/constants.js";
import {
  listMeetings,
  deleteAllMeetings,
} from "../shared/meeting-repository.js";
import { triggerDownload } from "../shared/utils/download.js";

const QUOTA = 10 * 1024 * 1024;
const mb = (bytes) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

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
        "Download all meetings (JSON)",
      ),
      confirming
        ? h(
            "span",
            { class: "row" },
            h(
              "span",
              {},
              `Delete ${index.length} saved meeting${index.length === 1 ? "" : "s"}? This cannot be undone.`,
            ),
            h(
              "button",
              { type: "button", class: "btn btn-danger", onclick: deleteAll },
              "Delete everything",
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
              "Keep",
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
            "Delete all meetings",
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
      status.textContent = `Downloaded ${meetings.length} meetings.`;
    } catch (err) {
      status.textContent = `Couldn't export: ${err.message}.`;
    }
  }

  async function deleteAll() {
    try {
      await deleteAllMeetings();
      confirming = false;
      status.textContent = "All saved meetings were deleted.";
      onChanged();
    } catch (err) {
      status.textContent = `Couldn't delete: ${err.message}.`;
    }
  }

  drawActions();
  return h(
    "section",
    { class: "settings-group", "aria-labelledby": "g-data" },
    h("h2", { id: "g-data" }, "Your data"),
    h(
      "p",
      {},
      `${index.length} saved meeting${index.length === 1 ? "" : "s"}, ${mb(used)} of about ${mb(quota)} used.`,
    ),
    h(
      "div",
      { class: "meter", role: "img", "aria-label": `${pct}% of storage used` },
      h("div", { class: "meter-fill", style: `width:${pct}%` }),
    ),
    actions,
    status,
  );
}
