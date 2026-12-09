import { STORAGE_KEYS, meetingKey } from "./constants.js";
import * as storage from "./storage.js";
import { normalizeTranscript, summarize } from "../core/transcript-schema.js";

const INDEX_LOCK = "vk:index";
const DAY_MS = 86_400_000;

export const listMeetings = () => storage.get(STORAGE_KEYS.INDEX, []);

export async function getMeeting(id) {
  return normalizeTranscript(await storage.get(meetingKey(id), null));
}

function applyRetention(index, { maxMeetings, retentionDays, keepIds, now }) {
  const keep = [];
  const dropped = [];
  index.forEach((s, i) => {
    const tooMany = i >= maxMeetings;
    const tooOld =
      retentionDays > 0 &&
      now - (s.endedAt ?? s.startedAt) > retentionDays * DAY_MS;
    const protectedId = i === 0 || keepIds.includes(s.id); // never the newest, never a live one
    (!protectedId && (tooMany || tooOld) ? dropped : keep).push(s);
  });
  return { keep, dropped };
}

export function saveMeeting(transcript, opts = {}) {
  const {
    maxMeetings = 25,
    retentionDays = 0,
    autoPruneOnFull = false,
    liveIds = [],
  } = opts;
  return storage.withLock(INDEX_LOCK, async () => {
    const current = await storage.get(STORAGE_KEYS.INDEX, []);
    const previous = current.find((s) => s.id === transcript.id);
    let index = current.filter((s) => s.id !== transcript.id);
    index.push(summarize(transcript, previous));
    index.sort((a, b) => b.startedAt - a.startedAt);

    const write = (idx) =>
      storage.setMany({
        [meetingKey(transcript.id)]: transcript,
        [STORAGE_KEYS.INDEX]: idx,
      });
    try {
      await write(index);
    } catch (err) {
      if (!autoPruneOnFull || !storage.isQuotaError(err)) throw err;
      const victim = [...index]
        .reverse()
        .find((s) => s.id !== transcript.id && !liveIds.includes(s.id));
      if (!victim) throw err;
      await storage.remove(meetingKey(victim.id));
      index = index.filter((s) => s.id !== victim.id);
      await write(index);
    }

    const { keep, dropped } = applyRetention(index, {
      maxMeetings,
      retentionDays,
      keepIds: [transcript.id, ...liveIds],
      now: Date.now(),
    });
    if (dropped.length) {
      await storage.set(STORAGE_KEYS.INDEX, keep);
      await storage.remove(dropped.map((s) => meetingKey(s.id)));
    }
  });
}

export function deleteMeeting(id) {
  return storage.withLock(INDEX_LOCK, async () => {
    const index = (await storage.get(STORAGE_KEYS.INDEX, [])).filter(
      (s) => s.id !== id,
    );
    await storage.set(STORAGE_KEYS.INDEX, index);
    await storage.remove(meetingKey(id));
  });
}

export function deleteAllMeetings() {
  return storage.withLock(INDEX_LOCK, async () => {
    const index = await storage.get(STORAGE_KEYS.INDEX, []);
    await storage.remove(index.map((s) => meetingKey(s.id)));
    await storage.set(STORAGE_KEYS.INDEX, []);
  });
}

export function patchIndexEntry(id, patch) {
  return storage.withLock(INDEX_LOCK, async () => {
    const index = await storage.get(STORAGE_KEYS.INDEX, []);
    await storage.set(
      STORAGE_KEYS.INDEX,
      index.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    );
  });
}

export function setMeetingStatus(id, { status, endReason }) {
  return storage.withLock(INDEX_LOCK, async () => {
    const t = await storage.get(meetingKey(id), null);
    if (!t) return false;
    const next = { ...t, status, endReason };
    const index = await storage.get(STORAGE_KEYS.INDEX, []);
    const previous = index.find((s) => s.id === id);
    await storage.setMany({
      [meetingKey(id)]: next,
      [STORAGE_KEYS.INDEX]: index.map((s) =>
        s.id === id ? summarize(normalizeTranscript(next), previous) : s,
      ),
    });
    return true;
  });
}
