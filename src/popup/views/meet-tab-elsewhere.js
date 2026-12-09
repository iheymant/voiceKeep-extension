import { meetingRow, entriesRow } from "./stats.js";

export default ({ snapshot }) => ({
  stats: snapshot.meetingCode
    ? [meetingRow(snapshot), entriesRow(snapshot)]
    : [],
  secondary: [],
});
