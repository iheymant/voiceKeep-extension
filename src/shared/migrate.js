import { STORAGE_KEYS } from "./constants.js";
import * as storage from "./storage.js";
import { uuid } from "./utils/ids.js";
import { pendingSteps, SCHEMA_VERSION } from "../core/migrations/index.js";

const BACKUP_TTL_MS = 30 * 86_400_000;

export function runMigrations({ now = Date.now(), genId = uuid } = {}) {
  return storage.withLock("vk:migrate", async () => {
    const all = await storage.getAll();
    const schema = all[STORAGE_KEYS.SCHEMA] ?? 1;
    const legacy = all[STORAGE_KEYS.LEGACY_MEETINGS];
    const isUpgrade =
      all[STORAGE_KEYS.SCHEMA] !== undefined ||
      (Array.isArray(legacy) && legacy.length > 0) ||
      all[STORAGE_KEYS.INDEX] !== undefined;

    const ran = [];
    for (const step of pendingSteps(schema)) {
      const data = {
        legacy,
        settings: all[STORAGE_KEYS.SETTINGS],
        index: all[STORAGE_KEYS.INDEX],
        isUpgrade,
        now,
      };
      const result = step.up(data, { genId });
      if (result.backup)
        await storage.set(result.backup.key, result.backup.value);
      if (Object.keys(result.set).length) await storage.setMany(result.set);
      if (result.remove.length) await storage.remove(result.remove);
      await storage.set(STORAGE_KEYS.SCHEMA, step.to);
      Object.assign(all, result.set);
      ran.push(step.id);
    }

    const stale = Object.entries(all)
      .filter(
        ([k, v]) =>
          k.startsWith(STORAGE_KEYS.BACKUP_PREFIX) &&
          now - (v?.at ?? 0) > BACKUP_TTL_MS,
      )
      .map(([k]) => k);
    if (stale.length) await storage.remove(stale);

    if (all[STORAGE_KEYS.SCHEMA] !== SCHEMA_VERSION && !ran.length)
      await storage.set(STORAGE_KEYS.SCHEMA, SCHEMA_VERSION);
    return { ran };
  });
}
