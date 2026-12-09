import { meetingRow, entriesRow, speakersRow, featureRows } from "./stats.js";

export default ({ snapshot, settings }) => ({
  stats: [
    meetingRow(snapshot),
    entriesRow(snapshot),
    speakersRow(snapshot),
    ...featureRows(snapshot, settings),
  ],
  secondary: [
    { id: "end-and-save", label: "End and save" },
    { id: "clear", label: "Clear" },
  ],
});
