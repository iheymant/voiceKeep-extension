export function groupTurns(entries, { gapMs = 60000 } = {}) {
  const turns = [];
  let prev = null;
  for (const entry of entries) {
    const turn = turns[turns.length - 1];
    if (
      turn &&
      prev &&
      prev.speaker === entry.speaker &&
      entry.startTime - prev.updatedTime <= gapMs
    ) {
      turn.entries.push(entry);
    } else {
      turns.push({
        speaker: entry.speaker,
        startTime: entry.startTime,
        entries: [entry],
      });
    }
    prev = entry;
  }
  return turns;
}
