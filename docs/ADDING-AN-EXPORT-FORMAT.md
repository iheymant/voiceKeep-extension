# Adding an export format

An exporter is one file plus one line in `src/export/registry.js`. The popup's format menu and the options page's
default-format list are built from that registry, so no UI code changes.

## Descriptor

```js
{
  id, label, enabled,
  delivery: "file" | "clipboard",   // what the popup does with the result
  contract: 2,                      // 2 = export(model, options); 1 = export(transcript, options), the 0.2.0 shape
  fileExtension, mimeType,          // file delivery
  export(model, options)            // returns string | Blob, sync or async
}
```

`model` (from `core/export-model.js`) holds what every format needs, so you do not repeat it:
`header` (title, platform label, dates, duration, participants), `meta` (extra rows added by features),
`items` (turns and gap markers in time order), `turns`, `gaps`, `sections` (text blocks added by features),
`docActions`, and `options` (`showTimestamps`, `turnGapMs`, `includeGaps`).

The manager runs: normalize the transcript, build the model, run features' `onExport` hooks, call your exporter, then
build the file name from the `export.filenameTemplate` setting. You do not write any of those steps.

## Worked example: Markdown

```js
import { formatClock, formatDateTime } from "../../shared/utils/time.js";

export const markdownExporter = {
  id: "md",
  label: "Markdown",
  enabled: true,
  delivery: "file",
  contract: 2,
  fileExtension: "md",
  mimeType: "text/markdown",

  export(model) {
    const { header, options } = model;
    const head = [
      `# ${header.title}`,
      `*${header.platformLabel} · ${formatDateTime(header.startedAt)}*`,
      `**Participants:** ${header.participants.join(", ") || "none recorded"}`,
      ...model.meta.map((r) => `**${r.label}:** ${r.value}`),
    ].join("\n\n");

    const body = model.items
      .map((item) => {
        if (item.kind === "gap") return `*${item.gap.label}, ${formatClock(item.gap.from)} to ${formatClock(item.gap.to)}*`;
        const { turn } = item;
        const stamp = options.showTimestamps ? ` (${formatClock(turn.startTime)})` : "";
        return `### ${turn.speaker}${stamp}\n\n${turn.entries.map((e) => e.text).join("\n\n")}`;
      })
      .join("\n\n");

    return `${head}\n\n${body}\n`;
  },
};
```

Then add it to `EXPORTERS` in `src/export/registry.js`, reload the extension, and add a test next to the others in
`tests/export.test.js`.

Escape anything you put into a markup format (HTML, XML) with `escapeHtml` from `shared/utils/text.js`.

## Clipboard delivery

`clipboard-exporter.js` returns text with `delivery: "clipboard"`; the popup copies it instead of downloading.

## Disabled formats

`enabled: false` keeps a format registered but hidden (the PDF stub). The manager refuses to run it.

## Adding a button to the exported HTML page

Features add buttons with `model.addDocAction({ id, label })` in their `onExport` hook; the page's handler for that
`id` goes in `templates/transcript-actions.js`. The built-in actions are in `DOC_ACTIONS` in `html-exporter.js`.
