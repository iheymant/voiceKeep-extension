import { saveMeeting } from "../../shared/meeting-repository.js";
import { isContextInvalidated, isQuotaError } from "../../shared/storage.js";

const LARGE_TRANSCRIPT_CHARS = 200_000;

export function createAutosaver({
  store,
  getSettings,
  logger,
  onResult = () => {},
  liveIds = () => [],
}) {
  let debounceTimer = null;
  let intervalTimer = null;
  let stopped = false;
  let saving = null;

  const textSize = () =>
    store.getTranscript().entries.reduce((n, e) => n + e.text.length, 0);

  async function flushNow() {
    clearTimeout(debounceTimer);
    debounceTimer = null;
    if (saving) await saving.catch(() => {});
    if (!store.isDirty() || store.entryCount() === 0) return;

    // snapshot and mark clean before the await: edits during the write set dirty again
    const snapshot = store.snapshot();
    store.markClean();
    const { storage: cfg } = getSettings();
    saving = saveMeeting(snapshot, {
      maxMeetings: cfg.maxMeetings,
      retentionDays: cfg.retentionDays,
      autoPruneOnFull: cfg.autoPruneOnFull,
      liveIds: liveIds(),
    });
    try {
      await saving;
      logger.debug(`saved ${snapshot.entries.length} entries`);
      onResult({ ok: true });
    } catch (err) {
      store.markDirty();
      const kind = isContextInvalidated()
        ? "context-invalidated"
        : isQuotaError(err)
          ? "quota"
          : "io";
      if (kind === "context-invalidated") stop();
      else logger.error(`save failed (${kind}), will retry:`, err);
      onResult({ ok: false, error: { kind, message: err.message } });
    } finally {
      saving = null;
    }
  }

  function touch() {
    if (stopped) return;
    clearTimeout(debounceTimer);
    const base = getSettings().storage.saveDebounceMs;
    debounceTimer = setTimeout(
      flushNow,
      textSize() > LARGE_TRANSCRIPT_CHARS ? Math.max(base, 5000) : base,
    );
  }

  function start() {
    if (intervalTimer || stopped) return;
    intervalTimer = setInterval(
      flushNow,
      getSettings().storage.autoSaveIntervalMs,
    );
  }

  function stop() {
    stopped = true;
    clearTimeout(debounceTimer);
    clearInterval(intervalTimer);
    debounceTimer = intervalTimer = null;
  }

  start();
  return { flushNow, touch, stop };
}
