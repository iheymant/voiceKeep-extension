import { t } from "../../shared/i18n.js";
import { meetingRow, entriesRow } from "./stats.js";

export default ({ snapshot }) => ({
  stats: [meetingRow(snapshot), entriesRow(snapshot)],
  secondary:
    snapshot.counters.entries > 0
      ? [{ id: "download-saved", label: t("btn.downloadSaved") }]
      : [],
});
