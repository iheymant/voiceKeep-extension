import { STORAGE_KEYS } from "../shared/constants.js";
import * as storage from "../shared/storage.js";
import { getSettings } from "../shared/settings.js";
import { FULL_SCHEMA } from "../shared/full-schema.js";
import { listMeetings } from "../shared/meeting-repository.js";
import { MSG, sendToWorker } from "../shared/messages.js";

export async function createStore(onChange) {
  const data = { registry: [], meetings: [], onboarding: null, settings: null };

  async function loadAll() {
    const [registry, meetings, onboarding, settings] = await Promise.all([
      storage.get(STORAGE_KEYS.LIVE, [], "session").catch(() => []),
      listMeetings(),
      storage.get(STORAGE_KEYS.ONBOARDING, null),
      getSettings(FULL_SCHEMA),
    ]);
    Object.assign(data, { registry, meetings, onboarding, settings });
  }

  await loadAll();

  let timer = null;
  const unsubscribe = storage.onChanged(() => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      try {
        await loadAll();
        onChange();
      } catch (err) {
        console.error("[VoiceKeep][popup] could not refresh:", err);
      }
    }, 50);
  }, ["local", "session"]);

  sendToWorker(MSG.REGISTRY_REFRESH, {}).then((r) => {
    if (!r.ok)
      console.warn("[VoiceKeep][popup] registry refresh failed:", r.error.code);
  });

  return {
    data,
    reload: loadAll,
    dispose: unsubscribe,
    flags: () => ({
      onboardingDone: Boolean(data.onboarding?.completedAt),
      dismissedBanners: data.onboarding?.dismissed ?? [],
      lastEnded: data.meetings[0] ?? null,
    }),
  };
}
