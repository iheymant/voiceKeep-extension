import { STORAGE_KEYS } from "../shared/constants.js";
import * as storage from "../shared/storage.js";
import { MSG, validateRequest } from "../core/protocol.js";
import { sendToTab } from "../shared/messages.js";
import {
  setMeetingStatus,
  listMeetings,
} from "../shared/meeting-repository.js";
import { uuid } from "../shared/utils/ids.js";

const MIRROR_DEBOUNCE_MS = 100;
const RECONNECT_GRACE_MS = 1500;
const RESTORE_GRACE_MS = 10_000;

export function createRegistry({ logger, getUpdatedAt, onChange }) {
  const entries = new Map();
  const ports = new Map();
  const acked = new Set();
  let known = {}; // tabId -> { recordId, at }; survives a worker restart
  let mirrorTimer = null;

  function changed() {
    onChange?.(list());
    clearTimeout(mirrorTimer);
    mirrorTimer = setTimeout(mirror, MIRROR_DEBOUNCE_MS);
  }

  async function mirror() {
    try {
      await storage.set(STORAGE_KEYS.LIVE, list(), "session");
    } catch (err) {
      logger.error("could not mirror the tab registry:", err);
    }
  }

  const list = () => [...entries.values()];

  async function rememberTab(tabId, recordId) {
    if (known[tabId]?.recordId === recordId) return;
    known = { ...known, [tabId]: { recordId, at: Date.now() } };
    try {
      await storage.set(STORAGE_KEYS.KNOWN_TABS, known);
    } catch (err) {
      logger.warn("could not store known tabs:", err.message);
    }
  }

  async function forgetTab(tabId) {
    if (!known[tabId]) return;
    const { [tabId]: _gone, ...rest } = known;
    known = rest;
    await storage.set(STORAGE_KEYS.KNOWN_TABS, known).catch(() => {});
  }

  function upsert(sender, snapshot) {
    const tabId = sender.tab?.id;
    if (tabId == null) return;
    const withAck =
      snapshot.page === "ended" &&
      acked.has(snapshot.sessionId) &&
      !snapshot.acknowledgedAt
        ? { ...snapshot, acknowledgedAt: Date.now() }
        : snapshot;
    entries.set(tabId, {
      sessionId: snapshot.sessionId,
      tabId,
      windowId: sender.tab.windowId,
      snapshot: withAck,
      seenAt: Date.now(),
    });
    if (snapshot.recordId) rememberTab(tabId, snapshot.recordId);
    changed();
  }

  function onPortMessage(port, message) {
    const valid = validateRequest(message);
    if (!valid.ok)
      return logger.warn(
        `ignoring bad message from tab: ${valid.code} ${valid.message}`,
      );
    const { type, payload } = message;
    if (type === MSG.TAB_ANNOUNCE || type === MSG.TAB_STATE_CHANGED)
      upsert(port.sender, payload.snapshot);
    else if (type === MSG.TAB_ENDED && payload.unloading)
      remove(port.sender.tab?.id, { markNavigated: true });
  }

  function attachPort(port) {
    const tabId = port.sender?.tab?.id;
    if (tabId == null) return;
    ports.set(tabId, port);
    port.onMessage.addListener((m) => onPortMessage(port, m));
    port.onDisconnect.addListener(() => {
      if (ports.get(tabId) === port) ports.delete(tabId);
      setTimeout(() => {
        if (!ports.has(tabId)) verify(tabId);
      }, RECONNECT_GRACE_MS);
    });
  }

  async function markStale(tabId, reason) {
    const entry = entries.get(tabId);
    if (!entry || entry.snapshot.stale?.reason === reason) return;
    entries.set(tabId, {
      ...entry,
      snapshot: { ...entry.snapshot, stale: { reason, by: "worker" } },
    });
    changed();
  }

  /** Ask a tab whether its content script still answers; mark it stale if not. */
  async function verify(tabId) {
    const entry = entries.get(tabId);
    if (!entry) return;
    let tab;
    try {
      tab = await chrome.tabs.get(tabId);
    } catch {
      return remove(tabId);
    }
    const probe = await sendToTab(tabId, MSG.TAB_PROBE, { nonce: uuid() });
    if (probe.ok) {
      if (entry.snapshot.stale?.by === "worker") {
        const fresh = await sendToTab(tabId, MSG.SESSION_GET, {});
        if (fresh.ok) upsert({ tab }, fresh.data.snapshot);
      }
      return;
    }
    const reason = tab.discarded
      ? "unreachable"
      : entry.seenAt < getUpdatedAt()
        ? "updated"
        : "orphaned";
    logger.warn(
      `tab ${tabId} does not answer (${probe.error.code}); marking it ${reason}`,
    );
    markStale(tabId, reason);
  }

  const verifyAll = () => Promise.all([...entries.keys()].map(verify));

  async function remove(tabId, { markNavigated = false } = {}) {
    if (tabId == null) return;
    const entry = entries.get(tabId);
    const recordId = entry?.snapshot.recordId ?? known[tabId]?.recordId;
    entries.delete(tabId);
    ports.delete(tabId);
    changed();
    await completeIfRecording(
      recordId,
      markNavigated ? "navigated" : "tab-closed",
    );
    if (!markNavigated) await forgetTab(tabId);
  }

  async function completeIfRecording(recordId, endReason) {
    if (!recordId) return;
    try {
      const summary = (await listMeetings()).find((s) => s.id === recordId);
      if (summary?.status === "recording")
        await setMeetingStatus(recordId, { status: "complete", endReason });
    } catch (err) {
      logger.error("could not mark the meeting complete:", err);
    }
  }

  async function restore() {
    try {
      known = await storage.get(STORAGE_KEYS.KNOWN_TABS, {});
      const saved = await storage.get(STORAGE_KEYS.LIVE, [], "session");
      for (const entry of saved)
        if (!entries.has(entry.tabId)) entries.set(entry.tabId, entry);
    } catch (err) {
      logger.error("could not restore the tab registry:", err);
    }
    setTimeout(() => {
      for (const [tabId, entry] of entries)
        if (
          !ports.has(tabId) &&
          Date.now() - entry.seenAt > RESTORE_GRACE_MS - 1
        )
          verify(tabId);
    }, RESTORE_GRACE_MS);
    changed();
  }

  return {
    attachPort,
    restore,
    verifyAll,
    list,
    remove,
    ack(sessionId) {
      acked.add(sessionId);
      for (const [tabId, entry] of entries) {
        if (entry.sessionId === sessionId) {
          entries.set(tabId, {
            ...entry,
            snapshot: { ...entry.snapshot, acknowledgedAt: Date.now() },
          });
        }
      }
      changed();
    },
    flushAll: (reason) =>
      Promise.all(
        [...entries.keys()].map((tabId) =>
          sendToTab(tabId, MSG.TAB_FLUSH_NOW, { reason }),
        ),
      ),
  };
}
