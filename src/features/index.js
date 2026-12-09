import { wordCountFeature } from "./word-count/index.js";

export const FEATURES = [wordCountFeature];

export const FAILURE_LIMIT = 3;

export const isEnabled = (feature, settings) =>
  settings.features?.[feature.id]?.enabled ?? feature.enabledByDefault;

export const enabledFeatures = (settings, context) =>
  FEATURES.filter(
    (f) => f.contexts.includes(context) && isEnabled(f, settings),
  );

export function createFeatureRunner({
  settings,
  logger,
  setMeta,
  getTranscript,
  features = FEATURES,
}) {
  const failures = new Map();
  const active = features.filter(
    (f) => f.contexts.includes("content") && isEnabled(f, settings),
  );

  const ctxFor = (f) => ({
    settings: settings.features?.[f.id] ?? {},
    logger,
    setMeta,
    get transcript() {
      return getTranscript();
    },
  });

  function call(name, ...args) {
    for (const f of active) {
      const hook = f.hooks?.[name];
      if (!hook || (failures.get(f.id) ?? 0) >= FAILURE_LIMIT) continue;
      try {
        hook(...args, ctxFor(f));
      } catch (err) {
        const n = (failures.get(f.id) ?? 0) + 1;
        failures.set(f.id, n);
        logger.error(
          `feature "${f.id}" ${name} failed (${n}/${FAILURE_LIMIT}):`,
          err,
        );
        if (n >= FAILURE_LIMIT)
          logger.warn(`feature "${f.id}" disabled until reload`);
      }
    }
  }

  return {
    onMeetingStart: (t) => call("onMeetingStart", t),
    onEntry: (entry, t) => call("onEntry", entry, t),
    onTranscriptUpdate: (t) => call("onTranscriptUpdate", t),
    onMeetingEnd: (t) => call("onMeetingEnd", t),
    failureCount: (id) => failures.get(id) ?? 0,
  };
}

export function runExportHooks(model, { transcript, settings, logger }) {
  for (const f of enabledFeatures(settings, "export")) {
    const hook = f.hooks?.onExport;
    if (!hook) continue;
    try {
      hook(model, {
        settings: settings.features?.[f.id] ?? {},
        logger,
        transcript,
        setMeta() {},
      });
    } catch (err) {
      logger.error(`feature "${f.id}" onExport failed:`, err);
    }
  }
  return model;
}
