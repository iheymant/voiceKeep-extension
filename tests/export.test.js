import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { groupTurns } from "../src/core/group-turns.js";
import { buildExportModel } from "../src/core/export-model.js";
import { convertLegacyMeeting } from "../src/core/migrations/legacy.js";
import { exportTranscript, listExporters } from "../src/export/export-manager.js";
import { buildFilename } from "../src/shared/utils/filename.js";
import { createTranscriptStore } from "../src/content/transcript/transcript-store.js";
import { BASE_SCHEMA } from "../src/core/settings-schema.js";
import { resolveSettings } from "../src/core/settings-core.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const loadText = async (p) => fs.readFileSync(path.join(root, p), "utf8");
const settings = (over = {}) => resolveSettings(BASE_SCHEMA, over);
const quiet = { error() {}, warn() {}, debug() {}, info() {} };

const EVIL = "<img src=x onerror=alert(1)>";
const sample = () => ({
  version: 1, id: "id-1-abcdef", platform: "meet", meetingId: "abc-defg-hij",
  title: "Google Meet • abc-defg-hij", startedAt: 1_000_000, endedAt: 1_090_000,
  participants: ["Ann", EVIL],
  entries: [
    { id: "1", speaker: "Ann", text: "Hello <b>there</b>", startTime: 1_000_000, updatedTime: 1_003_000 },
    { id: "2", speaker: "Ann", text: "Second sentence", startTime: 1_010_000, updatedTime: 1_012_000 },
    { id: "3", speaker: EVIL, text: "hi", startTime: 1_020_000, updatedTime: 1_021_000 },
    { id: "4", speaker: "Ann", text: "after a long pause", startTime: 1_090_000, updatedTime: 1_090_000 },
  ],
  meta: { wordCount: 9, gaps: [{ from: 1_030_000, to: 1_050_000, reason: "paused" }, { from: 1_060_000, reason: "rejoin" }] },
});

const run = (format, t = sample(), s = settings()) => exportTranscript(format, t, { settings: s, logger: quiet, loadText });
const htmlOf = async (t, s) => (await (await run("html", t, s)).blob.text());

test("legacy 0.1.x meeting converts to the v1 shape, preserving order", () => {
  let n = 0;
  const t = convertLegacyMeeting({
    id: "m1", createdAt: new Date("2026-06-14T10:00:00").getTime(), documentTitle: "VoiceKeep • abc",
    meetingUrl: "https://meet.google.com/abc-defg-hij?authuser=0", participants: ["Ann"],
    transcript: [{ speaker: "Ann", text: "one", time: "10:00:05 AM" }, { speaker: "Ann", text: "two", time: "garbage" }],
  }, () => `g${++n}`);
  assert.equal(t.meetingId, "abc-defg-hij");
  assert.deepEqual(t.entries.map((e) => e.text), ["one", "two"]);
  assert.ok(t.entries[0].startTime <= t.entries[1].startTime);
});

test("groupTurns: speaker change or long pause starts a new turn", () => {
  const turns = groupTurns(sample().entries, { gapMs: 60000 });
  assert.deepEqual(turns.map((t) => [t.speaker, t.entries.length]), [["Ann", 2], [EVIL, 1], ["Ann", 1]]);
});

test("the model interleaves gap markers, hides unfinished and rejoin gaps, and respects includeGaps", () => {
  const m = buildExportModel(sample());
  assert.deepEqual(m.items.map((i) => i.kind), ["turn", "turn", "gap", "turn"]);
  assert.equal(m.items[2].gap.label, "Capture paused");
  assert.equal(buildExportModel(sample(), { includeGaps: false }).gaps.length, 0);
});

test("html export escapes everything, is self-contained, and has the action bar", async () => {
  const html = await htmlOf();
  assert.ok(!html.includes("<img src=x") && !html.includes("<b>there</b>"));
  assert.ok(html.includes("&lt;b&gt;there&lt;/b&gt;"));
  assert.ok(!/<link\b|<script[^>]+src=/.test(html), "no external requests");
  // the only address allowed in the file is the VoiceKeep page behind the install button and credit
  const urls = html.match(/https?:\/\/[^\s"'<>)]+/g) ?? [];
  assert.ok(urls.every((u) => u.startsWith("https://0xhemant.com/builds/voicekeep")), `unexpected address in the document: ${urls}`);
  assert.ok(html.includes('data-action="print"') && html.includes('data-action="copy"'));
  assert.ok(html.includes("@media print"));
  assert.ok(html.includes('dir="auto"'));
  assert.ok(html.includes("Capture paused"));
});

test("Words row comes from the word-count feature, not from the exporter", async () => {
  assert.ok((await htmlOf()).includes("<dt>Words</dt><dd"));
  const off = settings({ features: { "word-count": { enabled: false } } });
  assert.ok(!(await htmlOf(sample(), off)).includes("<dt>Words</dt>"));
});

test("a feature that throws in onExport does not break the export", async () => {
  const { FEATURES } = await import("../src/features/index.js");
  const boom = { id: "boom", label: "b", description: "", enabledByDefault: true, contexts: ["export"], hooks: { onExport() { throw new Error("nope"); } } };
  FEATURES.push(boom);
  try {
    const out = await run("txt");
    assert.equal(out.delivery, "file");
  } finally {
    FEATURES.pop();
  }
});

test("txt export and clipboard export share the same text", async () => {
  const file = await run("txt");
  const clip = await run("clipboard-text");
  assert.equal(clip.delivery, "clipboard");
  assert.equal(await file.blob.text(), clip.text);
  assert.ok(clip.text.includes("Ann\nHello <b>there</b>\nSecond sentence"));
  assert.ok(clip.text.includes("-- Capture paused,"));
});

test("showTimestamps=false is honoured", async () => {
  const html = await htmlOf(sample(), settings({ export: { showTimestamps: false } }));
  assert.ok(!html.includes('class="turn-time"'));
});

test("unknown and disabled formats throw a readable error", async () => {
  await assert.rejects(run("docx"), /Unknown export format/);
  await assert.rejects(run("pdf"), /not available yet/);
  assert.ok(listExporters().every((e) => e.enabled));
});

test("file name comes from the template and is always safe", () => {
  const t = sample();
  assert.match(buildFilename(t, "txt"), /^VoiceKeep_abc-defg-hij_.+_ID1AB\.txt$/);
  assert.match(buildFilename(t, "txt", "{code}-{platform}"), /^abc-defg-hij-meet\.txt$/);
  assert.ok(!buildFilename(t, "txt", "../../{unknown}{code}").includes("/"));
});

test("transcript store: out-of-order append is sorted, unknown update ignored, status tracked", () => {
  const s = createTranscriptStore({ id: "T", platform: "meet", meetingId: "x", title: "t", startedAt: 0 });
  s.apply([
    { type: "append", entry: { id: "b", speaker: "B", text: "second", startTime: 200, updatedTime: 250 } },
    { type: "append", entry: { id: "a", speaker: "A", text: "first", startTime: 100, updatedTime: 300 } },
    { type: "update", id: "nope", text: "x", updatedTime: 999 },
  ]);
  const t = s.getTranscript();
  assert.deepEqual(t.entries.map((e) => e.id), ["a", "b"]);
  assert.deepEqual(t.participants, ["B", "A"]);
  assert.equal(t.startedAt, 100, "starts at the first caption, not at the lobby");
  assert.equal(t.endedAt, 300);
  assert.equal(t.status, "recording");
  s.setStatus("complete", "left");
  assert.deepEqual([t.status, t.endReason], ["complete", "left"]);
  assert.equal(s.isDirty(), true);
});

// 0.3.1: pictures, header settings, scrollable panel
const PNG = "data:image/png;base64,iVBORw0KGgo=";
const withAvatars = (avatars) => ({ ...sample(), meta: { ...sample().meta, avatars } });

test("default document title is 'VoiceKeep Transcript | Google Meet'", async () => {
  const html = await htmlOf(sample());
  assert.match(html, /<title>VoiceKeep Transcript \| Google Meet<\/title>/);
  assert.match(html, /<h1 id="doc-title">VoiceKeep Transcript \| Google Meet<\/h1>/);
  assert.ok((await run("txt")).blob && (await (await run("txt")).blob.text()).startsWith("VoiceKeep Transcript | Google Meet\n"));
});

test("header title, subtitle, brand and footer follow settings; unknown tokens vanish", async () => {
  const html = await htmlOf(sample(), settings({ export: { headerTitleTemplate: "Notes {code} {nope}", brandName: "Acme", footerText: "Kept by Acme" } }));
  assert.match(html, /<title>Notes abc-defg-hij<\/title>/);
  assert.ok(html.includes("Acme") && html.includes("Kept by Acme"));
  assert.ok(!html.includes("{nope}"));
});

test("a stored picture shows as an image, only for its speaker", async () => {
  const html = await htmlOf(withAvatars({ Ann: PNG }));
  assert.ok(html.includes(`<img src="${PNG}"`));
  assert.equal(html.split(`<img src="${PNG}"`).length - 1, 3); // chip + two Ann turns
});

test("script-like or oversized pictures are dropped and initials are shown", async () => {
  const bad = { Ann: 'data:image/svg+xml;base64,PHN2Zz4=', [EVIL]: `${PNG}" onerror="alert(1)` };
  const html = await htmlOf(withAvatars(bad));
  assert.ok(!html.includes("<img src="));
  assert.ok(html.includes('class="avatar hue-'));
  const big = await htmlOf(withAvatars({ Ann: `data:image/png;base64,${"A".repeat(31_000)}` }));
  assert.ok(!big.includes("<img src="));
});

test("showAvatars=false hides stored pictures", async () => {
  const html = await htmlOf(withAvatars({ Ann: PNG }), settings({ export: { showAvatars: false } }));
  assert.ok(!html.includes("<img src="));
});

test("scrollTranscript toggles the scroll class; print rules always expand it", async () => {
  assert.match(await htmlOf(sample()), /<body class="scroll">/);
  const off = await htmlOf(sample(), settings({ export: { scrollTranscript: false } }));
  assert.ok(!off.includes('class="scroll"'));
  assert.match(off, /@media print[\s\S]*max-height: none/);
});

test("accent override accepts only #rrggbb", async () => {
  assert.ok((await htmlOf(sample(), settings({ export: { accentColor: "#0071e3" } }))).includes("--color-accent: #0071e3"));
  const html = await htmlOf(sample(), settings({ export: { accentColor: "red;}</style><script>x</script>" } }));
  assert.ok(!html.includes("<script>x"));
});

test("speaker chips and entries carry the data the filter script uses", async () => {
  const html = await htmlOf(sample());
  assert.ok(html.includes('data-speaker="Ann"') && html.includes("data-entry"));
  assert.ok(!html.includes("<img src=x"));
});
