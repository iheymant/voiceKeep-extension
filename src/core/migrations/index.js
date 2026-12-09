import { convertLegacyMeeting } from "./legacy.js";
import { summarize } from "../transcript-schema.js";

export const SCHEMA_VERSION = 3;

const MEETING_PREFIX = "vk:meeting:";

const step002 = {
  id: "002-index-per-meeting",
  from: 1,
  to: 2,
  description:
    "Move the 0.1.x meetings array to one key per meeting plus an index",
  up({ legacy }, { genId }) {
    const meetings = Array.isArray(legacy) ? legacy : [];
    const set = {};
    const summaries = [];
    for (const m of meetings) {
      const t = convertLegacyMeeting(m, genId);
      set[MEETING_PREFIX + t.id] = t;
      summaries.push(summarize(t));
    }
    summaries.sort((a, b) => b.startedAt - a.startedAt);
    set["vk:index"] = summaries;
    return { set, remove: meetings.length ? ["meetings"] : [] };
  },
};

const step003 = {
  id: "003-state-model",
  from: 2,
  to: 3,
  description:
    "Mark settings version; existing users skip first-run onboarding",
  up({ settings, index, isUpgrade, now }) {
    const set = { "vk:settings": { ...(settings ?? {}), _v: 1 } };
    if (isUpgrade)
      set["vk:onboarding"] = { version: 1, completedAt: now, dismissed: [] };
    return {
      set,
      remove: [],
      backup: {
        key: "vk:backup:2",
        value: { settings: settings ?? null, index: index ?? null, at: now },
      },
    };
  },
};

export const STEPS = [step002, step003];

export const pendingSteps = (schema) => STEPS.filter((s) => s.from >= schema);
