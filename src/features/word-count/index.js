import { countWords } from "../../shared/utils/text.js";
import { t } from "../../shared/i18n.js";

export const wordCountFeature = {
  id: "word-count",
  label: "Word count",
  description:
    "Shows a running word count while capturing and adds a Words row to exports.",
  enabledByDefault: true,
  contexts: ["content", "popup", "export"],
  settings: [],
  requires: [],

  hooks: {
    onTranscriptUpdate(transcript, ctx) {
      const total = transcript.entries.reduce(
        (n, e) => n + countWords(e.text),
        0,
      );
      ctx.setMeta("wordCount", total);
    },
    onExport(model, ctx) {
      const words = ctx.transcript.meta?.wordCount;
      if (typeof words === "number") model.addMetaRow(t("stat.words"), words);
    },
  },

  popup: {
    slots: {
      "live-stat": (snapshot) =>
        typeof snapshot.meta?.wordCount === "number"
          ? { label: t("stat.words"), value: String(snapshot.meta.wordCount) }
          : null,
    },
  },
};
