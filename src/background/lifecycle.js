import * as storage from "../shared/storage.js";
import { runMigrations } from "../shared/migrate.js";
import {
  listMeetings,
  setMeetingStatus,
} from "../shared/meeting-repository.js";

const UPDATED_AT_KEY = "vk:updated-at";

export async function migrate(logger) {
  try {
    const { ran } = await runMigrations();
    if (ran.length) logger.info(`storage migrated: ${ran.join(", ")}`);
  } catch (err) {
    logger.error(
      "storage migration failed (existing data left untouched):",
      err,
    );
  }
}

async function markInterrupted(logger) {
  try {
    for (const s of await listMeetings()) {
      if (s.status === "recording")
        await setMeetingStatus(s.id, {
          status: "interrupted",
          endReason: "interrupted",
        });
    }
  } catch (err) {
    logger.error("could not mark interrupted recordings:", err);
  }
}

export function registerLifecycle({ logger, registry, setUpdatedAt }) {
  storage
    .allowContentAccessToSession()
    .catch((err) =>
      logger.error("could not open session storage to tabs:", err),
    );

  chrome.runtime.onInstalled.addListener(async ({ reason }) => {
    await migrate(logger);
    if (reason === "update") {
      const at = Date.now();
      setUpdatedAt(at);
      await storage.set(UPDATED_AT_KEY, at, "session").catch(() => {});
    }
  });

  chrome.runtime.onStartup.addListener(async () => {
    await migrate(logger);
    await markInterrupted(logger);
  });

  chrome.runtime.onUpdateAvailable.addListener(async () => {
    await Promise.race([
      registry.flushAll("update"),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
    chrome.runtime.reload();
  });

  chrome.tabs.onRemoved.addListener((tabId) => registry.remove(tabId));
}

export async function loadUpdatedAt() {
  return (await storage.get(UPDATED_AT_KEY, 0, "session").catch(() => 0)) || 0;
}
