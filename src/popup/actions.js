import { MSG, ERR, sendToTab, sendToWorker } from "../shared/messages.js";
import { STORAGE_KEYS } from "../shared/constants.js";
import * as storage from "../shared/storage.js";
import {
  getMeeting,
  deleteMeeting,
  patchIndexEntry,
} from "../shared/meeting-repository.js";
import { exportTranscript } from "../export/export-manager.js";
import { triggerDownload } from "../shared/utils/download.js";
import { getPlatform } from "../shared/platforms.js";
import { uuid } from "../shared/utils/ids.js";
import { t } from "../shared/i18n.js";

const reasonFor = (error) =>
  error.code === ERR.TIMEOUT ? t("toast.timeout") : t("toast.unreachable");

export async function sessionCommand(
  tabId,
  type,
  payload = {},
  verb = "update",
) {
  const id = uuid();
  let response = await sendToTab(tabId, type, payload, { id });
  if (!response.ok && response.error.retryable)
    response = await sendToTab(tabId, type, payload, { id });
  if (response.ok) return { ok: true, data: response.data };
  const message =
    response.error.code === ERR.NO_RECEIVER ||
    response.error.code === ERR.TIMEOUT
      ? reasonFor(response.error)
      : t("toast.actionFailed", {
          verb: t(`verb.${verb}`),
          reason: response.error.message,
        });
  return { ok: false, message };
}

export async function switchToTab(entry) {
  try {
    await chrome.tabs.update(entry.tabId, { active: true });
    if (entry.windowId != null)
      await chrome.windows.update(entry.windowId, { focused: true });
    window.close();
    return { ok: true };
  } catch {
    return { ok: false, message: t("toast.unreachable") };
  }
}

export async function openMeet(platformId) {
  await chrome.tabs.create({ url: getPlatform(platformId).homeUrl });
  window.close();
  return { ok: true };
}

export async function reloadTab(tabId) {
  try {
    await chrome.tabs.reload(tabId);
    window.close();
    return { ok: true };
  } catch {
    return { ok: false, message: t("toast.unreachable") };
  }
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return { ok: true, message: t("toast.copied") };
  } catch {
    return { ok: false, message: t("toast.clipboardBlocked") };
  }
}

export async function copyDiagnostics(tabId) {
  const response = await sendToTab(
    tabId,
    MSG.SESSION_DIAGNOSTICS,
    {},
    { retry: true },
  );
  if (!response.ok) return { ok: false, message: reasonFor(response.error) };
  return copyText(response.data.text);
}

export async function exportMeeting(id, format, settings, logger = console) {
  try {
    const transcript = await getMeeting(id);
    if (!transcript) return { ok: false, message: t("toast.meetingGone") };
    const out = await exportTranscript(format, transcript, {
      settings,
      logger,
    });
    if (out.delivery === "clipboard") {
      const copied = await copyText(out.text);
      if (!copied.ok) return copied;
      await patchIndexEntry(id, { exportedAt: Date.now() });
      return copied;
    }
    triggerDownload(out.blob, out.filename);
    await patchIndexEntry(id, { exportedAt: Date.now() });
    return { ok: true };
  } catch (err) {
    logger.error("export failed:", err);
    return {
      ok: false,
      message: t("toast.exportFailed", {
        format,
        reason: err.message,
      }),
    };
  }
}

export async function removeMeeting(id) {
  try {
    await deleteMeeting(id);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      message: t("toast.deleteFailed", { reason: err.message }),
    };
  }
}

export async function acknowledgeEnded(sessionId, recordId) {
  await sendToWorker(MSG.REGISTRY_ACK_ENDED, { sessionId });
  if (recordId)
    await patchIndexEntry(recordId, { acknowledgedAt: Date.now() }).catch(
      () => {},
    );
  return { ok: true };
}

export async function finishOnboarding() {
  const current = (await storage.get(STORAGE_KEYS.ONBOARDING, null)) ?? {
    version: 1,
    dismissed: [],
  };
  await storage.set(STORAGE_KEYS.ONBOARDING, {
    ...current,
    completedAt: Date.now(),
  });
}

export async function dismissBanner(key) {
  const current = (await storage.get(STORAGE_KEYS.ONBOARDING, null)) ?? {
    version: 1,
    dismissed: [],
  };
  await storage.set(STORAGE_KEYS.ONBOARDING, {
    ...current,
    dismissed: [...(current.dismissed ?? []), key],
  });
}
