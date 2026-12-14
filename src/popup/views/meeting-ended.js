import { t } from "../../shared/i18n.js";

export default ({ snapshot, summary }) => ({
  stats: [
    {
      label: t("stat.messages"),
      value: String(snapshot ? snapshot.counters.entries : summary.entryCount),
    },
  ],
  secondary: [{ id: "dismiss", label: t("btn.notNow") }],
});
