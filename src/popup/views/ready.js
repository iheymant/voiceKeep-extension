import { meetingRow } from "./stats.js";

export default ({ snapshot }) => ({
  stats: [meetingRow(snapshot)],
  secondary: [],
});
