import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { installFakeChrome } from "../helpers/fake-chrome.js";
import { runMigrations } from "../../src/shared/migrate.js";
import { SCHEMA_VERSION, pendingSteps } from "../../src/core/migrations/index.js";
import { normalizeTranscript } from "../../src/core/transcript-schema.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = (name) => JSON.parse(fs.readFileSync(path.join(here, "..", "fixtures", name), "utf8"));

async function boot(data) {
  const chrome = installFakeChrome();
  for (const [k, v] of Object.entries(data)) chrome.storage.local.data.set(k, structuredClone(v));
  return chrome;
}
const snapshot = (chrome) => Object.fromEntries(chrome.storage.local.data);
let n = 0;
const opts = { now: 2_000_000_000_000, genId: () => `gen-${++n}` };

test("0.1.x data: meetings move to per-meeting keys, nothing is lost", async () => {
  n = 0;
  const chrome = await boot(fixture("storage-0.1.x.json"));
  const { ran } = await runMigrations(opts);
  assert.deepEqual(ran, ["002-index-per-meeting", "003-state-model"]);

  const s = snapshot(chrome);
  assert.equal(s["vk:schema"], SCHEMA_VERSION);
  assert.equal(s.meetings, undefined, "legacy array removed");
  assert.equal(s["vk:index"].length, 2);
  assert.equal(s["vk:index"][0].id, "m-old-2", "newest first");
  const t = s["vk:meeting:m-old-1"];
  assert.deepEqual(t.entries.map((e) => e.text), ["Hello everyone", "Hi Ann"]);
  assert.equal(t.meetingId, "abc-defg-hij");
  assert.equal(normalizeTranscript(t).status, "complete");
  assert.deepEqual(s["vk:settings"], { _v: 1 }, "0.1.x had no settings; the version marker is added");
  assert.ok(s["vk:onboarding"].completedAt, "upgraders skip the first-run strip");
  assert.ok(s["vk:backup:2"], "a backup is written before the settings step");
});

test("0.2.0 data: meeting records are untouched, settings get a version", async () => {
  const chrome = await boot(fixture("storage-0.2.0.json"));
  const before = JSON.stringify(chrome.storage.local.data.get("vk:meeting:t1"));
  const { ran } = await runMigrations(opts);
  assert.deepEqual(ran, ["003-state-model"]);
  const s = snapshot(chrome);
  assert.equal(JSON.stringify(s["vk:meeting:t1"]), before, "byte-identical");
  assert.deepEqual(s["vk:settings"], { capture: { stabilityDelayMs: 1500 }, _v: 1 });
  // a v1 record reads as v2 without being rewritten
  const read = normalizeTranscript(s["vk:meeting:t1"]);
  assert.deepEqual([read.version, read.status, read.meta.gaps], [2, "complete", []]);
  assert.equal(s["vk:meeting:t1"].version, 1);
});

test("running twice changes nothing the second time", async () => {
  n = 0;
  const chrome = await boot(fixture("storage-0.1.x.json"));
  await runMigrations(opts);
  const first = JSON.stringify(Object.fromEntries([...chrome.storage.local.data].filter(([k]) => k.startsWith("vk:meeting:"))));
  const again = await runMigrations(opts);
  assert.deepEqual(again.ran, []);
  const second = JSON.stringify(Object.fromEntries([...chrome.storage.local.data].filter(([k]) => k.startsWith("vk:meeting:"))));
  assert.equal(second, first);
});

test("fresh install: schema is set, no onboarding flag (so the popup shows first run)", async () => {
  const chrome = await boot({});
  await runMigrations(opts);
  const s = snapshot(chrome);
  assert.equal(s["vk:schema"], SCHEMA_VERSION);
  assert.equal(s["vk:onboarding"], undefined);
  assert.deepEqual(s["vk:index"], []);
});

test("an interrupted run resumes at the step that did not finish", async () => {
  n = 0;
  const data = fixture("storage-0.1.x.json");
  const chrome = await boot(data);
  // pretend step 002 finished and wrote its schema number, but step 003 never ran
  await runMigrations(opts);
  chrome.storage.local.data.set("vk:schema", 2);
  chrome.storage.local.data.delete("vk:onboarding");
  const { ran } = await runMigrations(opts);
  assert.deepEqual(ran, ["003-state-model"]);
});

test("old backups are cleaned up after 30 days", async () => {
  const chrome = await boot({ ...fixture("storage-0.2.0.json"), "vk:backup:1": { at: opts.now - 31 * 86_400_000 } });
  await runMigrations(opts);
  assert.equal(chrome.storage.local.data.has("vk:backup:1"), false);
});

test("pendingSteps", () => {
  assert.deepEqual(pendingSteps(1).map((s) => s.to), [2, 3]);
  assert.deepEqual(pendingSteps(2).map((s) => s.to), [3]);
  assert.deepEqual(pendingSteps(3), []);
});
