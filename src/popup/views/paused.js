import { t } from "../../shared/i18n.js";
import { meetingRow, entriesRow, speakersRow, featureRows } from "./stats.js";

export default ({ snapshot, settings }) => ({
  stats: [
    meetingRow(snapshot),
    entriesRow(snapshot),
    speakersRow(snapshot),
    ...featureRows(snapshot, settings),
  ],
  secondary: [
    { id: "end-and-save", label: t("btn.endAndSave") },
    { id: "clear", label: t("btn.clear") },
  ],
});
