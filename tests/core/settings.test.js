import test from "node:test";
import assert from "node:assert/strict";
import { BASE_SCHEMA } from "../../src/core/settings-schema.js";
import { buildSchema, coerce, defaultsOf, resolveSettings, toSparse, applyPatch, getPath, withEnumOptions } from "../../src/core/settings-core.js";
import { FULL_SCHEMA } from "../../src/shared/full-schema.js";

test("every definition is complete and its default is valid", () => {
  const keys = new Set();
  for (const d of FULL_SCHEMA) {
    assert.ok(!keys.has(d.key), `duplicate ${d.key}`);
    keys.add(d.key);
    assert.ok(d.label, `${d.key} has a label`);
    assert.ok(["boolean", "enum", "int", "number", "string", "secret"].includes(d.type), `${d.key} type`);
    assert.equal(coerce(d, d.default).valid, true, `${d.key} default passes its own validation`);
    if (d.type === "enum") assert.ok(d.validate.options.includes(d.default), `${d.key} default is an option`);
  }
});

test("coerce clamps numbers and rejects wrong types", () => {
  const d = BASE_SCHEMA.find((x) => x.key === "storage.maxMeetings");
  assert.deepEqual(coerce(d, 5), { value: 5, valid: true });
  assert.equal(coerce(d, 10_000).valid, false);
  assert.equal(coerce(d, 10_000).value, d.validate.max);
  assert.equal(coerce(d, "12").value, 12);
  assert.deepEqual(coerce(d, "abc"), { value: d.default, valid: false });
  const b = BASE_SCHEMA.find((x) => x.key === "recording.autoStart");
  assert.equal(coerce(b, "yes").valid, false);
});

test("resolveSettings: defaults fill in, bad values fall back, unknown keys survive", () => {
  const bad = [];
  const out = resolveSettings(BASE_SCHEMA, { capture: { stabilityDelayMs: "nope" }, future: { thing: 1 }, _v: 1 }, (k) => bad.push(k));
  assert.equal(out.capture.stabilityDelayMs, defaultsOf(BASE_SCHEMA).capture.stabilityDelayMs);
  assert.deepEqual(bad, ["capture.stabilityDelayMs"]);
  assert.deepEqual(out.future, { thing: 1 });
  assert.equal(out._v, undefined);
});

test("sparse storage keeps only what differs from the default", () => {
  const full = resolveSettings(BASE_SCHEMA, { debug: true });
  assert.deepEqual(toSparse(BASE_SCHEMA, full), { debug: true });
  assert.deepEqual(toSparse(BASE_SCHEMA, resolveSettings(BASE_SCHEMA, {})), {});
});

test("applyPatch removes a value that equals the default and keeps _v and unknown keys", () => {
  let o = applyPatch(BASE_SCHEMA, { _v: 1, future: 7 }, { debug: true });
  assert.deepEqual(o, { _v: 1, future: 7, debug: true });
  o = applyPatch(BASE_SCHEMA, o, { debug: false });
  assert.deepEqual(o, { _v: 1, future: 7 });
  o = applyPatch(BASE_SCHEMA, {}, { "storage.maxMeetings": 99999 });
  assert.equal(getPath(o, "storage.maxMeetings"), BASE_SCHEMA.find((d) => d.key === "storage.maxMeetings").validate.max);
});

test("buildSchema rejects duplicate keys; enum options can be narrowed", () => {
  assert.throws(() => buildSchema([BASE_SCHEMA[0]]), /duplicate/);
  const narrowed = withEnumOptions(BASE_SCHEMA, "export.defaultFormat", ["txt"]);
  assert.deepEqual(narrowed.find((d) => d.key === "export.defaultFormat").validate.options, ["txt"]);
});

test("the options form offers exactly the file exporters", () => {
  const opts = FULL_SCHEMA.find((d) => d.key === "export.defaultFormat").validate.options;
  assert.deepEqual(opts.sort(), ["html", "txt"]);
});
