import { escapeHtml } from "../../shared/utils/text.js";
import {
  formatClock,
  formatDateTime,
  formatDuration,
} from "../../shared/utils/time.js";
import { loadText as defaultLoadText } from "../../shared/utils/assets.js";
import { renderTemplate } from "../render-template.js";

const TEMPLATE_DIR = "src/export/templates/";

export const DOC_ACTIONS = [
  { id: "print", label: "Print / Save as PDF", primary: true },
  { id: "copy", label: "Copy transcript" },
  { id: "install", label: "Get your own free transcripts", primary: true },
];

const renderActions = (actions) =>
  actions
    .map(
      (a) =>
        `<button type="button" data-action="${escapeHtml(a.id)}"${a.primary ? ' class="primary"' : ""}>${escapeHtml(a.label)}</button>`,
    )
    .join("\n    ");

const hueOf = (name) => {
  let h = 0;
  for (const ch of String(name)) h = (h * 31 + ch.codePointAt(0)) % 6;
  return h;
};
const initialsOf = (name) => {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  const chars = [...parts[0]];
  const first = chars[0];
  const second = parts.length > 1 ? [...parts[parts.length - 1]][0] : chars[1] ?? "";
  return (first + second).toUpperCase();
};

// Pictures were checked in buildExportModel; the alt is empty because the name is always next to it.
const renderAvatar = (name, picture) =>
  picture
    ? `<span class="avatar"><img src="${picture}" alt=""></span>`
    : `<span class="avatar hue-${hueOf(name)}" aria-hidden="true">${escapeHtml(initialsOf(name))}</span>`;

function renderFacts(model) {
  const { header } = model;
  const rows = [
    ["Platform", header.platformLabel],
    ["Date", formatDateTime(header.startedAt)],
    ["Duration", formatDuration(header.durationMs)],
    ["Participants", String(header.participants.length)],
    ["Messages", String(model.transcript.entries.length)],
    ...model.meta.map((r) => [r.label, r.value]),
  ];
  return rows
    .map(
      ([k, v]) =>
        `<dl class="fact"><dt>${escapeHtml(k)}</dt><dd dir="auto">${escapeHtml(v)}</dd></dl>`,
    )
    .join("\n    ");
}

function renderSpeakers(model) {
  if (!model.speakers.length) return "";
  const chips = model.speakers
    .map(
      (s) =>
        `<li><button type="button" class="speaker-chip" data-speaker="${escapeHtml(s.name)}" aria-pressed="false">${renderAvatar(s.name, s.picture)}<span dir="auto">${escapeHtml(s.name)}</span> <span class="n">${s.entries}</span></button></li>`,
    )
    .join("\n      ");
  return `<section class="speakers" aria-label="Participants">
    <h2>Participants <span class="visually-hidden">(select one to filter the transcript)</span></h2>
    <ul class="speaker-list">
      ${chips}
    </ul>
  </section>`;
}

function renderSections(model) {
  return model.sections
    .map(
      (s) =>
        `<section class="extra" id="${escapeHtml(s.id)}"><h2>${escapeHtml(s.title)}</h2><p dir="auto">${escapeHtml(s.text)}</p></section>`,
    )
    .join("\n  ");
}

function renderBody(model) {
  if (!model.items.length)
    return '<p class="empty">No captions were recorded.</p>';
  return model.items
    .map((item) => {
      if (item.kind === "gap") {
        const { gap } = item;
        return `<p class="gap" data-gap>${escapeHtml(gap.label)}, ${escapeHtml(formatClock(gap.from))} to ${escapeHtml(formatClock(gap.to))}</p>`;
      }
      const { turn } = item;
      const clock = formatClock(turn.startTime);
      const time = !model.options.showTimestamps
        ? ""
        : `<time class="turn-time" datetime="${new Date(turn.startTime).toISOString()}">${escapeHtml(clock)}</time>`;
      const paragraphs = turn.entries
        .map(
          (e) =>
            `<p class="entry" dir="auto" data-entry data-text="${escapeHtml(e.text)}">${escapeHtml(e.text)}</p>`,
        )
        .join("\n      ");
      return `<article class="turn" data-turn data-speaker="${escapeHtml(turn.speaker)}" data-time="${escapeHtml(clock)}">
    ${renderAvatar(turn.speaker, model.avatars[turn.speaker])}
    <div class="turn-body">
      <div class="turn-head"><h3 class="speaker" dir="auto">${escapeHtml(turn.speaker)}</h3>${time}</div>
      ${paragraphs}
    </div>
  </article>`;
    })
    .join("\n  ");
}

function accentOverride(hex) {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex ?? "")) return "";
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const text =
    (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? "#111111" : "#ffffff";
  return `:root, :root:not([data-theme]) { --color-accent: ${hex}; --color-accent-text: ${text}; }`;
}

function bodyClasses(options) {
  const classes = [
    options.scrollTranscript ? "scroll" : "",
    options.showTimestamps ? "" : "no-times",
  ].filter(Boolean);
  return classes.length ? ` class="${classes.join(" ")}"` : "";
}

export const htmlExporter = {
  id: "html",
  label: "HTML document",
  enabled: true,
  delivery: "file",
  contract: 2,
  fileExtension: "html",
  mimeType: "text/html",

  async export(model, { loadText = defaultLoadText, fileBase = "" } = {}) {
    const [template, tokens, css, script] = await Promise.all([
      loadText(`${TEMPLATE_DIR}transcript.html`),
      loadText("src/styles/tokens.css"),
      loadText(`${TEMPLATE_DIR}transcript.css`),
      loadText(`${TEMPLATE_DIR}transcript-actions.js`),
    ]);

    const { header, options } = model;
    const brand = header.brand;
    return renderTemplate(template, {
      docTitle: header.documentTitle || header.title,
      style: `${tokens}\n${css}\n${accentOverride(options.accentColor)}`,
      bodyAttrs: bodyClasses(options),
      timesToggle: options.showTimestamps
        ? '<label class="toggle"><input id="vk-times" type="checkbox" checked> Timestamps</label>'
        : "",
      brand,
      brandMark: [...(brand || "V")][0].toUpperCase(),
      subtitle: header.subtitle
        ? `<p class="subtitle" dir="auto">${escapeHtml(header.subtitle)}</p>`
        : "",
      statusNote:
        header.status && header.status !== "complete"
          ? `<p class="status-note">Recording status: ${escapeHtml(header.status)}</p>`
          : "",
      actions: renderActions(model.docActions),
      facts: renderFacts(model),
      speakers: renderSpeakers(model),
      sections: renderSections(model),
      body: renderBody(model),
      footer: model.footer,
      script,
      fileBase,
    });
  },
};
