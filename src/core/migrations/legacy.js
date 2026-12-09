export function convertLegacyMeeting(m, genId) {
  const createdAt = Number(m.createdAt) || 0;
  const day = new Date(createdAt).toDateString();
  let last = createdAt;

  const entries = (Array.isArray(m.transcript) ? m.transcript : []).map((e) => {
    let t = Date.parse(`${day} ${e.time}`);
    if (Number.isNaN(t)) t = last + 1;
    while (t < last) t += 86_400_000;
    last = t;
    return {
      id: genId(),
      speaker: e.speaker || "Unknown",
      text: e.text || "",
      startTime: t,
      updatedTime: t,
    };
  });

  let meetingId = null;
  try {
    meetingId =
      new URL(m.meetingUrl).pathname.split("/").filter(Boolean).pop() ?? null;
  } catch {}

  return {
    version: 1,
    id: m.id || genId(),
    platform: "meet",
    meetingId,
    title: m.documentTitle || "Imported meeting",
    startedAt: createdAt,
    endedAt: last,
    participants: Array.isArray(m.participants) ? [...m.participants] : [],
    entries,
    meta: {},
  };
}
