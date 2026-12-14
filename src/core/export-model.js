import { normalizeTranscript } from "./transcript-schema.js";
import { groupTurns } from "./group-turns.js";

export function buildExportModel(transcript, options = {}) {
  const t = normalizeTranscript(transcript);
  const tokens = options.tokens ?? {};
  const pictures =
    options.showAvatars === false ? {} : validPictures(t.meta.avatars);
  const model = {
    transcript: t,
    header: {
      title: t.title,
      platformId: t.platform,
      platformLabel: options.platformLabel ?? t.platform,
      startedAt: t.startedAt,
      endedAt: t.endedAt,
      durationMs: Math.max(0, t.endedAt - t.startedAt),
      participants: t.participants,
      documentTitle: fill(options.headerTitleTemplate ?? "{title}", tokens),
      subtitle: fill(options.headerSubtitleTemplate ?? "", tokens),
      brand: options.brandName ?? "",
      status: t.status,
    },
    footer: fill(options.footerText ?? "", tokens),
    avatars: pictures,
    speakers: speakerSummaries(t, pictures),
    meta: [],
    turns: groupTurns(t.entries, { gapMs: options.turnGapMs ?? 60000 }),
    gaps:
      options.includeGaps === false
        ? []
        : t.meta.gaps.filter(
            (g) => g.to !== undefined && g.reason !== "rejoin",
          ),
    sections: [],
    docActions: [...(options.docActions ?? [])],
    options: {
      showTimestamps: options.showTimestamps ?? true,
      turnGapMs: options.turnGapMs ?? 60000,
      includeGaps: options.includeGaps ?? true,
      scrollTranscript: options.scrollTranscript ?? true,
      accentColor: /^#[0-9a-fA-F]{6}$/.test(options.accentColor ?? "")
        ? options.accentColor
        : "",
    },
  };

  model.items = [
    ...model.turns.map((turn) => ({ kind: "turn", at: turn.startTime, turn })),
    ...model.gaps.map((gap) => ({
      kind: "gap",
      at: gap.from,
      gap: {
        ...gap,
        label:
          options.gapLabels?.[gap.reason] ??
          GAP_LABELS[gap.reason] ??
          gap.reason,
      },
    })),
  ].sort((a, b) => a.at - b.at);

  model.addMetaRow = (label, value) =>
    model.meta.push({ label, value: String(value) });
  model.addSection = (section) => model.sections.push(section);
  model.addDocAction = (action) => model.docActions.push(action);
  return model;
}

// English fallback. The wording shown to people is in src/locales (gap.*) and passed in as options.gapLabels.
export const GAP_LABELS = {
  paused: "Capture paused",
  "captions-off": "Captions were off",
  unreadable: "Captions could not be read",
};

/** "{name}" placeholders. Unknown names become empty text, so a typo never shows "{nmae}". */
export function fill(template, tokens) {
  return String(template)
    .replace(/\{(\w+)\}/g, (_, key) => tokens[key] ?? "")
    .trim();
}

const PICTURE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
function validPictures(meta) {
  const out = {};
  for (const [name, url] of Object.entries(meta ?? {})) {
    if (typeof url === "string" && url.length <= 30_000 && PICTURE.test(url))
      out[name] = url;
  }
  return out;
}

function speakerSummaries(t, pictures) {
  const counts = new Map();
  for (const e of t.entries)
    counts.set(e.speaker, (counts.get(e.speaker) ?? 0) + 1);
  const names = [...new Set([...t.participants, ...counts.keys()])];
  return names.map((name) => ({
    name,
    entries: counts.get(name) ?? 0,
    picture: pictures[name] ?? null,
  }));
}
