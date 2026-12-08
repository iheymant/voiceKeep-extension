export const TRANSCRIPT_VERSION = 2;

export function normalizeTranscript(t) {
  if (!t) return t;
  const meta = { ...(t.meta ?? {}) };
  if (!Array.isArray(meta.gaps)) meta.gaps = [];
  return {
    ...t,
    version: TRANSCRIPT_VERSION,
    status: t.status ?? "complete",
    endReason: t.endReason ?? null,
    meta,
  };
}

export function newTranscript({ id, platform, meetingId, title, startedAt }) {
  return {
    version: TRANSCRIPT_VERSION,
    id,
    platform,
    meetingId,
    title,
    startedAt,
    endedAt: startedAt,
    status: "recording",
    endReason: null,
    participants: [],
    entries: [],
    meta: { gaps: [] },
  };
}

export function summarize(t, previous = {}) {
  return {
    id: t.id,
    platform: t.platform,
    meetingId: t.meetingId,
    title: t.title,
    startedAt: t.startedAt,
    endedAt: t.endedAt,
    entryCount: t.entries.length,
    participantCount: t.participants.length,
    status: t.status ?? "complete",
    endReason: t.endReason ?? null,
    exportedAt: previous.exportedAt ?? null,
    acknowledgedAt: previous.acknowledgedAt ?? null,
    bytes: JSON.stringify(t).length,
  };
}
