import { MSG } from "../shared/messages.js";
import { UNDO_WINDOW_MS } from "../shared/constants.js";
import { getPlatform } from "../shared/platforms.js";
import { createLogger, initLogger } from "../shared/logger.js";
import { selectUiState } from "../core/ui-state.js";
import { UI_STATE as S } from "../core/states.js";
import { STATE_COPY, firstRun } from "../core/copy.js";
import { t, setLanguage, translatePage } from "../shared/i18n.js";
import { formatElapsed } from "../shared/utils/time.js";
import { h } from "../shared/utils/dom.js";
import { getContext } from "./context.js";
import { createStore } from "./store.js";
import * as actions from "./actions.js";
import { VIEWS } from "./views/index.js";
import { renderStateCard } from "./components/state-card.js";
import { renderBanners } from "./components/banner.js";
import { renderMeetingCard } from "./components/meeting-card.js";
import { createExportMenu } from "./components/export-menu.js";
import { createToaster } from "./components/toast.js";

const logger = createLogger("popup");
const $ = (id) => document.getElementById(id);

let ctx;
let store;
let toaster;
let exportMenu;
let confirmingId = null;
let lastUi = null;

async function main() {
  await initLogger();
  ctx = await getContext();
  toaster = createToaster($("toast"));
  store = await createStore(render);
  setLanguage(store.data.settings.appearance.language);
  translatePage();

  exportMenu = createExportMenu(store.data.settings.export.defaultFormat);
  $("format-slot").append(exportMenu.element);
  $("settings-btn").addEventListener("click", () =>
    chrome.runtime.openOptionsPage(),
  );

  render();
  setInterval(tickElapsed, 1000);
}

function render() {
  const { data } = store;
  applyTheme(data.settings.appearance.theme);
  if (
    setLanguage(data.settings.appearance.language) !==
    document.documentElement.lang
  )
    translatePage();

  const ui = selectUiState({
    registry: data.registry,
    activeTabId: ctx.tabId,
    flags: store.flags(),
    now: Date.now(),
  });
  lastUi = ui;
  const focusedId = document.activeElement?.dataset?.id;

  const snapshot = ui.focus?.snapshot ?? null;
  const summary = ui.fromStorage;
  const platform = getPlatform(
    snapshot?.platform ?? summary?.platform ?? "meet",
  );
  const copy = STATE_COPY[ui.state]
    ? STATE_COPY[ui.state](
        {
          variant: ui.variant,
          code: snapshot?.meetingCode ?? summary?.meetingId ?? "",
          entries: snapshot?.counters.entries ?? summary?.entryCount ?? 0,
          title: snapshot?.title ?? summary?.title ?? "",
          platform,
        },
        t,
      )
    : { pill: "", heading: t("toast.unknownState") };
  const view = (VIEWS[ui.state] ?? VIEWS[S.NO_MEETING_TAB])({
    snapshot,
    summary,
    settings: data.settings,
    ui,
  });

  $("first-run").replaceChildren(
    ...(ui.overlays.includes("first-run") ? [renderFirstRun()] : []),
  );
  $("banners").replaceChildren(
    ...renderBanners(ui.banners, {
      onDismiss: (key) => actions.dismissBanner(key),
    }),
  );
  $("state").replaceChildren(
    renderStateCard({ ui, copy, view, onAction: (id) => run(id) }),
  );
  $("others").replaceChildren(...renderOthers(ui));
  renderHistory();

  if (focusedId)
    document.querySelector(`[data-id="${CSS.escape(focusedId)}"]`)?.focus();
}

function applyTheme(theme) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

function renderFirstRun() {
  const FIRST_RUN = firstRun(t);
  return h(
    "section",
    { class: "first-run" },
    h("h2", {}, FIRST_RUN.title),
    h(
      "ol",
      {},
      FIRST_RUN.steps.map((s) => h("li", {}, s)),
    ),
    h("p", { class: "muted" }, FIRST_RUN.privacy),
    h("p", { class: "muted" }, FIRST_RUN.reload),
    h(
      "button",
      {
        type: "button",
        class: "btn",
        "data-id": "first-run-ok",
        onclick: () => actions.finishOnboarding(),
      },
      t("btn.gotIt"),
    ),
  );
}

function renderOthers(ui) {
  if (!ui.others.length) return [];
  return [
    h(
      "section",
      { class: "others" },
      h("h2", {}, t("list.alsoActive")),
      h(
        "ul",
        {},
        ui.others.map(({ entry, state }) =>
          h(
            "li",
            {},
            h(
              "span",
              { dir: "auto" },
              `${entry.snapshot.meetingCode ?? t("list.meeting")} - ${STATE_COPY[state]({ variant: null, code: "", entries: entry.snapshot.counters.entries, title: "", platform: null }, t).pill}`,
            ),
            h(
              "button",
              {
                type: "button",
                class: "link",
                onclick: () => actions.switchToTab(entry),
              },
              t("list.goToTab"),
            ),
          ),
        ),
      ),
    ),
  ];
}

function renderHistory() {
  const { meetings, settings, registry } = store.data;
  const liveIds = new Set(
    registry
      .filter((e) => e.snapshot.page === "in-call")
      .map((e) => e.snapshot.recordId),
  );
  const notDownloaded = meetings.filter(
    (m) => !m.exportedAt && !liveIds.has(m.id),
  ).length;

  $("history-note").textContent = meetings.length
    ? notDownloaded
      ? t("list.pruneNotePending", {
          max: settings.storage.maxMeetings,
          pending: notDownloaded,
        })
      : t("list.pruneNote", { max: settings.storage.maxMeetings })
    : t("list.empty");
  $("history-list").replaceChildren(
    ...meetings.map((m) =>
      renderMeetingCard(m, {
        live: liveIds.has(m.id),
        confirming: confirmingId === m.id,
        onDownload: (id) => download(id),
        onAskDelete: (id) => {
          confirmingId = id;
          render();
        },
        onCancelDelete: () => {
          confirmingId = null;
          render();
        },
        onConfirmDelete: async (id) => {
          confirmingId = null;
          report(await actions.removeMeeting(id));
          await store.reload();
          render();
        },
      }),
    ),
  );
}

const report = (result) => {
  if (result && result.message) toaster.show(result.message);
};

async function download(recordId) {
  report(
    await actions.exportMeeting(
      recordId,
      exportMenu.value(),
      store.data.settings,
      logger,
    ),
  );
  await store.reload();
  render();
}

function applyReturnedSnapshot(tabId, result) {
  const snapshot = result.data?.snapshot;
  if (!snapshot) return;
  store.data.registry = store.data.registry.map((e) =>
    e.tabId === tabId ? { ...e, snapshot, seenAt: Date.now() } : e,
  );
  render();
}

async function command(type, verb, payload) {
  const entry = lastUi.focus;
  if (!entry) return report({ message: t("toast.unreachable") });
  const result = await actions.sessionCommand(entry.tabId, type, payload, verb);
  if (!result.ok) return report(result);
  applyReturnedSnapshot(entry.tabId, result);
  return result;
}

async function run(id) {
  const ui = lastUi;
  const focus = ui.focus;
  const snapshot = focus?.snapshot;
  switch (id) {
    case "open-meet":
      return report(await actions.openMeet("meet"));
    case "switch":
      return report(await actions.switchToTab(focus));
    case "got-it":
      return window.close();
    case "start":
      return command(MSG.SESSION_START, "start");
    case "pause":
      return command(MSG.SESSION_PAUSE, "pause");
    case "resume":
      return command(MSG.SESSION_RESUME, "resume");
    case "end-and-save": {
      const result = await command(MSG.SESSION_END_AND_SAVE, "end");
      if (result) toaster.show(t("toast.saved"));
      return;
    }
    case "clear": {
      const result = await command(MSG.SESSION_CLEAR, "clear");
      if (!result) return;
      const token = result.data.undoToken;
      toaster.show(t("toast.cleared"), {
        ms: UNDO_WINDOW_MS,
        action: {
          label: t("btn.undo"),
          run: () =>
            command(MSG.SESSION_UNDO_CLEAR, "undo", { undoToken: token }),
        },
      });
      return;
    }
    case "copy-diagnostics":
      return report(await actions.copyDiagnostics(focus.tabId));
    case "reload-tab":
      return report(await actions.reloadTab(focus.tabId));
    case "download":
    case "download-saved": {
      const recordId = snapshot?.recordId ?? ui.fromStorage?.id;
      if (id === "download-saved" && focus)
        await actions.sessionCommand(
          focus.tabId,
          MSG.SESSION_SAVE_NOW,
          {},
          "save",
        );
      if (!recordId) return report({ message: t("toast.nothingSaved") });
      await download(recordId);
      if (id === "download")
        await actions.acknowledgeEnded(snapshot?.sessionId, recordId);
      return;
    }
    case "dismiss":
      return actions.acknowledgeEnded(
        snapshot?.sessionId,
        snapshot?.recordId ?? ui.fromStorage?.id,
      );
    default:
      logger.warn("unknown action", id);
  }
}

// Elapsed time is computed here from startedAt, so the worker never publishes once a second.
function tickElapsed() {
  for (const el of document.querySelectorAll("[data-since]")) {
    el.textContent = formatElapsed(Date.now() - Number(el.dataset.since));
  }
}

main().catch((err) => {
  console.error("[VoiceKeep][popup] failed to start:", err);
  document.body.append(
    h(
      "p",
      { class: "banner banner-error", role: "alert" },
      t("toast.startFailed", { reason: err.message }),
    ),
  );
});
