import { newTranscript } from "../../core/transcript-schema.js";

export function createTranscriptStore({
  id,
  platform,
  meetingId,
  title,
  startedAt = Date.now(),
}) {
  const transcript = newTranscript({
    id,
    platform,
    meetingId,
    title,
    startedAt,
  });
  const byId = new Map();
  let dirty = false;

  function insertSorted(entry) {
    let i = transcript.entries.length;
    while (i > 0 && transcript.entries[i - 1].startTime > entry.startTime) i--;
    transcript.entries.splice(i, 0, entry);
  }

  return {
    getTranscript: () => transcript,
    snapshot: () => structuredClone(transcript),
    getEntry: (entryId) => byId.get(entryId),
    entryCount: () => transcript.entries.length,
    isDirty: () => dirty,
    markDirty: () => {
      dirty = true;
    },
    markClean: () => {
      dirty = false;
    },

    apply(ops) {
      let changed = false;
      for (const op of ops) {
        if (op.type === "append") {
          const entry = { ...op.entry };
          byId.set(entry.id, entry);
          insertSorted(entry);
          // lobby time never counts: the transcript starts at its earliest caption
          if (transcript.entries[0] === entry)
            transcript.startedAt = entry.startTime;
          if (!transcript.participants.includes(entry.speaker))
            transcript.participants.push(entry.speaker);
          transcript.endedAt = Math.max(transcript.endedAt, entry.updatedTime);
          changed = true;
        } else if (op.type === "update") {
          const entry = byId.get(op.id);
          if (!entry) continue;
          entry.text = op.text;
          entry.updatedTime = op.updatedTime;
          transcript.endedAt = Math.max(transcript.endedAt, op.updatedTime);
          changed = true;
        }
      }
      if (changed) dirty = true;
      return changed;
    },

    setMeta(key, value) {
      if (JSON.stringify(transcript.meta[key]) === JSON.stringify(value))
        return;
      transcript.meta[key] = value;
      dirty = true;
    },

    setStatus(status, endReason = null) {
      transcript.status = status;
      transcript.endReason = endReason;
      dirty = true;
    },

    setTitle(title) {
      if (title && title !== transcript.title) {
        transcript.title = title;
        dirty = true;
      }
    },
  };
}
