import {
  meetingRow,
  entriesRow,
  speakersRow,
  elapsedRow,
  featureRows,
} from "./stats.js";

export default ({ snapshot, settings }) => ({
  stats: [
    meetingRow(snapshot),
    entriesRow(snapshot),
    speakersRow(snapshot),
    elapsedRow(snapshot),
    ...featureRows(snapshot, settings),
  ],
  caption: snapshot.lastCaption,
  secondary: [
    { id: "end-and-save", label: "End and save" },
    { id: "clear", label: "Clear" },
  ],
});
