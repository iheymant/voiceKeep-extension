import { uuid } from "../shared/utils/ids.js";
import { UNDO_WINDOW_MS, prefKey } from "../shared/constants.js";
import { getPlatform } from "../shared/platforms.js";
import * as storage from "../shared/storage.js";
import { deleteMeeting } from "../shared/meeting-repository.js";
import {
  EVENT,
  EFFECT,
  reduce,
  createState,
  configFromSettings,
  isCapturing,
} from "../core/tab-machine.js";
import {
  MSG,
  ERR,
  DEDUPE_WINDOW_MS,
  okResponse,
  errResponse,
} from "../core/protocol.js";
import { buildDiagnostics } from "../shared/utils/diagnostics.js";
import { createMergeStrategy } from "./transcript/merge-strategy.js";
import { createTranscriptStore } from "./transcript/transcript-store.js";
import { createAutosaver } from "./transcript/autosaver.js";
import { createFeatureRunner } from "../features/index.js";
import { createHints } from "./hints.js";
import { createAvatarCollector } from "./avatars.js";
import { shortenMiddle } from "../shared/utils/text.js";

const OBSERVE_EVERY_MS = 1000;
const COUNTER_PUBLISH_EVERY_MS = 1000;

export function createSession({
  adapter,
  meetingCode,
  settings,
  logger,
  link,
  version,
}) {
  let cfg = settings;
  const platform = getPlatform(adapter.id);

  let state = createState({
    sessionId: uuid(),
    meetingCode,
    platform: adapter.id,
    config: configFromSettings(cfg),
    at: Date.now(),
  });

  let store = newStore(state.sessionId);
  let strategy = createMergeStrategy(cfg);
  let features = newFeatures();
  let autosaver = newAutosaver();
  let source = null;
  let capturing = false;
  let lastBlocks = [];
  let parseHealth = "ok";
  let undo = null;
  let observeTimer = null;
  let tickTimer = null;
  let lastPublish = 0;
  let publishTimer = null;
  let lastPublishedKey = "";
  let destroyed = false;
  const handled = new Map();
  const avatars = createAvatarCollector({
    logger,
    onChange: () => syncAvatars(),
  });
  const hints = createHints({
    storageKeyFor: () => `${adapter.id}:${meetingCode}`,
  });

  function newStore(id) {
    return createTranscriptStore({
      id,
      platform: adapter.id,
      meetingId: meetingCode,
      title: state?.title ?? `${platform.label} • ${meetingCode}`,
    });
  }

  function newFeatures() {
    return createFeatureRunner({
      settings: cfg,
      logger,
      setMeta: (k, v) => store.setMeta(k, v),
      getTranscript: () => store.getTranscript(),
    });
  }

  function newAutosaver() {
    return createAutosaver({
      store,
      getSettings: () => cfg,
      logger,
      liveIds: () => [store.getTranscript().id],
      onResult: (result) => dispatch({ type: EVENT.SAVE_RESULT, ...result }),
    });
  }

  function dispatch(event) {
    if (destroyed && event.type !== EVENT.CALL_ENDED) return;
    const at = event.at ?? Date.now();
    const before = state;
    const result = reduce(state, { ...event, at });
    state = result.state;
    for (const effect of result.effects) {
      try {
        run(effect, at);
      } catch (err) {
        logger.error(`effect ${effect.type} failed:`, err);
      }
    }
    if (state.gaps !== before.gaps) {
      syncGaps();
      autosaver.touch();
    }
    if (state !== before) publish();
  }

  function apply(ops) {
    if (!ops.length) return;
    if (!store.apply(ops)) return;
    const t = store.getTranscript();
    for (const op of ops)
      if (op.type === "append") features.onEntry(op.entry, t);
    features.onTranscriptUpdate(t);
    if (ops.some((op) => op.type === "append")) syncAvatars();
    autosaver.touch();
    const entries = t.entries.length;
    const speakers = t.participants.length;
    const last = t.entries[entries - 1]?.speaker ?? null;
    const c = state.counters;
    if (c.entries !== entries || c.speakers !== speakers || c.last !== last) {
      dispatch({
        type: EVENT.ENTRY_COMMITTED,
        counters: { entries, speakers, last, lastEntryAt: null },
      });
    }
  }

  function syncAvatars() {
    const names = store.getTranscript().participants;
    store.setMeta("avatars", avatars.forSpeakers(names));
    autosaver.touch();
  }

  function syncGaps() {
    store.setMeta("gaps", state.gaps);
    if (state.startedAt && !store.entryCount())
      store.getTranscript().startedAt = state.startedAt;
  }

  async function finishSession(reason, status) {
    apply(strategy.flush());
    syncGaps();
    store.setStatus(status, reason);
    await autosaver.flushNow();
  }

  function run(effect, at) {
    switch (effect.type) {
      case EFFECT.START_CAPTURE:
        capturing = true;
        apply(strategy.ingest(lastBlocks, at));
        scheduleTick();
        break;
      case EFFECT.STOP_CAPTURE:
        capturing = false;
        break;
      case EFFECT.FLUSH:
        apply(strategy.flush());
        syncGaps();
        autosaver.flushNow();
        break;
      case EFFECT.SEAL_STRATEGY:
        apply(strategy.seal());
        break;
      case EFFECT.ARM_IGNORE_UNTIL_CHANGE:
        strategy.armIgnore(lastBlocks, at);
        break;
      case EFFECT.NEW_SESSION:
        if (store.getTranscript().id !== effect.sessionId)
          swapStore(newStore(effect.sessionId));
        break;
      case EFFECT.END_SESSION:
        finishSession(effect.reason, "complete").then(() =>
          link.ended({ sessionId: state.sessionId, reason: effect.reason }),
        );
        break;
      case EFFECT.MARK_COMPLETE:
        finishSession("user", "complete");
        break;
      case EFFECT.RESET_STORE:
        resetStore(effect);
        break;
      case EFFECT.RESTORE_STORE:
        restoreStore(effect.token);
        break;
      case EFFECT.PERSIST_PREF:
        persistPause(effect);
        break;
      case EFFECT.RUN_HOOK:
        if (effect.name === "onMeetingStart")
          features.onMeetingStart(store.getTranscript());
        if (effect.name === "onMeetingEnd")
          features.onMeetingEnd(store.getTranscript());
        break;
      case EFFECT.SHOW_HINT:
        showHint(effect.kind);
        break;
      default:
        logger.warn("unknown effect", effect.type);
    }
  }

  function showHint(kind) {
    if (kind === "clear") return hints.show("clear");
    if (kind === "captions-off" && !cfg.hints.inPageCaptionsHint) return;
    if (kind === "stale" && !cfg.hints.staleBanner) return;
    hints.show(kind);
  }

  async function swapStore(next) {
    const oldAutosaver = autosaver;
    store = next;
    autosaver = newAutosaver();
    strategy.reset();
    await oldAutosaver.flushNow();
    oldAutosaver.stop();
  }

  function resetStore({ sessionId, token, keepOld, undo: wantUndo }) {
    apply(strategy.flush());
    const oldStore = store;
    const oldAutosaver = autosaver;
    strategy.reset();
    clearTimeout(tickTimer);
    store = newStore(sessionId);
    autosaver = newAutosaver();
    const done = oldAutosaver.flushNow().finally(() => oldAutosaver.stop());

    const oldId = oldStore.getTranscript().id;
    if (!keepOld) {
      done
        .then(() => deleteMeeting(oldId))
        .catch((err) => logger.error("could not remove old record:", err));
      return;
    }
    if (!wantUndo) return;
    finalizeUndo(); // only one undo at a time
    undo = {
      token,
      oldStore,
      oldAutosaver,
      expiresAt: Date.now() + UNDO_WINDOW_MS,
      timer: setTimeout(finalizeUndo, UNDO_WINDOW_MS),
    };
    publish(true);
  }

  function finalizeUndo() {
    if (!undo) return;
    const { oldStore, timer } = undo;
    clearTimeout(timer);
    undo = null;
    deleteMeeting(oldStore.getTranscript().id).catch((err) =>
      logger.error("could not delete cleared record:", err),
    );
    publish(true);
  }

  function restoreStore(token) {
    if (!undo || undo.token !== token) return;
    apply(strategy.flush());
    const { oldStore, timer } = undo;
    clearTimeout(timer);
    undo = null;
    const current = store;
    const currentAutosaver = autosaver;
    const newId = current.getTranscript().id;

    const ops = current
      .getTranscript()
      .entries.map((entry) => ({ type: "append", entry }));
    store = oldStore;
    store.apply(ops);
    autosaver = newAutosaver();
    strategy.reset();
    currentAutosaver.flushNow().finally(() => {
      currentAutosaver.stop();
      deleteMeeting(newId).catch((err) =>
        logger.error("could not remove interim record:", err),
      );
    });
    autosaver.touch();
    const t = store.getTranscript();
    dispatch({
      type: EVENT.ENTRY_COMMITTED,
      counters: {
        entries: t.entries.length,
        speakers: t.participants.length,
        last: t.entries.at(-1)?.speaker ?? null,
        lastEntryAt: null,
      },
    });
    publish(true);
  }

  const PREF = () => prefKey(adapter.id, meetingCode);

  async function persistPause({ paused, at }) {
    try {
      if (paused) await storage.set(PREF(), { paused: true, at }, "session");
      else await storage.remove(PREF(), "session");
    } catch (err) {
      // a failed write only loses "stay paused after reload"; not worth interrupting capture
      logger.warn("could not store the pause preference:", err.message);
    }
  }

  async function restorePause() {
    try {
      const pref = await storage.get(PREF(), null, "session");
      if (pref?.paused && Date.now() - pref.at < 6 * 60 * 60_000)
        dispatch({ type: EVENT.SESSION_RESTORED, paused: true });
    } catch (err) {
      logger.debug("no pause preference available:", err.message);
    }
  }

  function scheduleTick() {
    clearTimeout(tickTimer);
    const due = strategy.nextDueTime();
    if (due === null) return;
    tickTimer = setTimeout(
      () => {
        apply(strategy.tick(Date.now()));
        scheduleTick();
      },
      Math.max(0, due - Date.now()),
    );
  }

  function onCaptions(blocks) {
    lastBlocks = blocks;
    if (!capturing) return;
    if (cfg.capture.captureAvatars) avatars.see(blocks);
    apply(strategy.ingest(blocks, Date.now()));
    scheduleTick();
  }

  function onSourceStatus({ captionsDetected }) {
    if (!captionsDetected) lastBlocks = [];
  }

  function startSource() {
    source = adapter.createCaptionSource({
      settings: cfg,
      logger,
      onCaptions,
      onStatus: onSourceStatus,
      onHealth: ({ parse }) => {
        parseHealth = parse;
      },
    });
    source.start();
  }

  function observe() {
    try {
      const at = Date.now();
      const signals = adapter.detect(document, location);
      dispatch({
        type: EVENT.OBSERVED,
        signals,
        parse: { health: parseHealth },
        sessionId: uuid(),
        at,
      });
      dispatch({ type: EVENT.TICK, at });
      if (state.title) store.setTitle(state.title);
    } catch (err) {
      logger.error("observing the page failed:", err);
    }
  }

  function getSnapshot() {
    const t = store.getTranscript();
    return {
      v: 1,
      sessionId: state.sessionId,
      recordId: t.id,
      platform: adapter.id,
      meetingCode,
      page: state.page,
      pageConfidence: state.pageConfidence,
      captions: state.captions,
      recorder: state.recorder,
      capturing: isCapturing(state),
      title: t.title,
      counters: state.counters,
      startedAt: state.startedAt,
      endedAt: state.endedAt,
      endReason: state.endReason,
      saveHealth: state.saveHealth,
      acknowledgedAt: state.acknowledgedAt,
      wipedAt: state.wipedAt,
      stale: state.stale,
      parse: parseHealth,
      gaps: state.gaps,
      lastCaption:
        cfg.ui.showLastCaption && t.entries.length
          ? shortenMiddle(t.entries.at(-1).text)
          : null,
      meta: Object.fromEntries(
        Object.entries(t.meta).filter(([, v]) => typeof v === "number"),
      ),
      undo: undo ? { token: undo.token, expiresAt: undo.expiresAt } : null,
      at: Date.now(),
    };
  }

  function publish(force = false) {
    if (destroyed) return;
    const snap = getSnapshot();
    const key = JSON.stringify({
      ...snap,
      counters: { ...snap.counters, lastEntryAt: 0 },
      at: 0,
      lastCaption: 0,
      meta: 0,
    });
    const structural = key !== lastPublishedKey;
    const now = Date.now();
    if (!force && !structural && now - lastPublish < COUNTER_PUBLISH_EVERY_MS) {
      clearTimeout(publishTimer);
      publishTimer = setTimeout(() => publish(true), COUNTER_PUBLISH_EVERY_MS);
      return;
    }
    lastPublishedKey = key;
    lastPublish = now;
    link.publish(snap);
  }

  const COMMAND_EVENT = {
    [MSG.SESSION_START]: EVENT.USER_START,
    [MSG.SESSION_PAUSE]: EVENT.USER_PAUSE,
    [MSG.SESSION_RESUME]: EVENT.USER_RESUME,
    [MSG.SESSION_END_AND_SAVE]: EVENT.USER_END_AND_SAVE,
  };

  async function handle(request) {
    const { id, type, payload } = request;
    const seen = handled.get(id);
    if (seen && Date.now() - seen.at < DEDUPE_WINDOW_MS) return seen.response;

    const response = await dispatchCommand(type, payload, id);
    if (
      response.ok &&
      type.startsWith("session/") &&
      type !== MSG.SESSION_GET &&
      type !== MSG.SESSION_DIAGNOSTICS
    ) {
      handled.set(id, { at: Date.now(), response });
    }
    for (const [k, v] of handled)
      if (Date.now() - v.at > DEDUPE_WINDOW_MS) handled.delete(k);
    return response;
  }

  async function dispatchCommand(type, payload, id) {
    switch (type) {
      case MSG.SESSION_GET:
        return okResponse(id, { snapshot: getSnapshot() });
      case MSG.SESSION_START:
      case MSG.SESSION_PAUSE:
      case MSG.SESSION_RESUME:
      case MSG.SESSION_END_AND_SAVE:
        dispatch({ type: COMMAND_EVENT[type] });
        if (type === MSG.SESSION_END_AND_SAVE) await autosaver.flushNow();
        return okResponse(id, { snapshot: getSnapshot() });
      case MSG.SESSION_CLEAR: {
        const token = uuid();
        dispatch({ type: EVENT.USER_CLEAR, sessionId: uuid(), token });
        return okResponse(id, { snapshot: getSnapshot(), undoToken: token });
      }
      case MSG.SESSION_UNDO_CLEAR:
        if (!undo || undo.token !== payload.undoToken)
          return errResponse(id, ERR.NOT_ALLOWED, "nothing to undo", false);
        dispatch({
          type: EVENT.USER_UNDO_CLEAR,
          sessionId: undo.oldStore.getTranscript().id,
          token: payload.undoToken,
        });
        return okResponse(id, { snapshot: getSnapshot() });
      case MSG.SESSION_SAVE_NOW:
        apply(strategy.flush());
        await autosaver.flushNow();
        return okResponse(id, { snapshot: getSnapshot() });
      case MSG.SESSION_DIAGNOSTICS:
        return okResponse(id, { text: diagnostics() });
      default:
        return errResponse(id, ERR.UNKNOWN_TYPE, type);
    }
  }

  function diagnostics() {
    const probe = adapter.selfTest(document);
    return buildDiagnostics({
      version,
      uiLanguage: document.documentElement.lang || null,
      groups: probe.groups,
      health: parseHealth,
      captions: state.captions,
      page: state.page,
      entryCount: store.entryCount(),
      userAgent: navigator.userAgent,
    });
  }

  // The meeting record is deleted from outside (options page, other tab): start a fresh record
  // instead of silently re-creating the old one on the next save.
  const stopWatchingStorage = storage.onChanged((changes) => {
    const key = `vk:meeting:${store.getTranscript().id}`;
    const change = changes[key];
    if (
      change &&
      change.newValue === undefined &&
      change.oldValue !== undefined &&
      !destroyed
    ) {
      logger.warn("the saved record was removed from storage");
      dispatch({ type: EVENT.STORAGE_WIPED, sessionId: uuid() });
    }
  });

  startSource();
  observeTimer = setInterval(observe, OBSERVE_EVERY_MS);
  restorePause().then(observe);

  return {
    meetingCode,
    handle,
    getSnapshot,
    publish: () => publish(true),

    async flush() {
      apply(strategy.flush());
      syncGaps();
      await autosaver.flushNow();
    },

    markStale(reason) {
      dispatch({ type: EVENT.STALE, reason });
    },

    applySettings(next) {
      cfg = next;
      dispatch({
        type: EVENT.SETTINGS_CHANGED,
        config: configFromSettings(cfg),
      });
      apply(strategy.flush());
      strategy = createMergeStrategy(cfg);
      features = newFeatures();
      source?.stop();
      startSource();
      publish(true);
    },

    async destroy(reason = "navigated") {
      clearInterval(observeTimer);
      clearTimeout(tickTimer);
      clearTimeout(publishTimer);
      stopWatchingStorage();
      source?.stop();
      if (state.page === "in-call")
        dispatch({ type: EVENT.CALL_ENDED, reason });
      else await this.flush();
      destroyed = true;
      finalizeUndo();
      hints.remove();
      await autosaver.flushNow();
      autosaver.stop();
    },
  };
}
