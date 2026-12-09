import { meetingRow, entriesRow } from "./stats.js";

export default ({ snapshot }) => ({
  stats:
    snapshot.counters.entries > 0
      ? [meetingRow(snapshot), entriesRow(snapshot)]
      : [meetingRow(snapshot)],
  secondary: [],
});
