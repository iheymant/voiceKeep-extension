// Keeps every language complete and consistent, and keeps the code and the text files in step.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { LOCALES } from "../src/locales/index.js";
import { createTranslator, interpolate, pickLanguage } from "../src/core/i18n.js";
import { BASE_SCHEMA } from "../src/core/settings-schema.js";
import { CONTENT_SCHEMA } from "../src/features/settings.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FORM = /\.(zero|one|two|few|many|other)$/;
const baseOf = (key) => key.replace(FORM, "");
const placeholders = (text) => new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
const same = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));

const en = LOCALES.en;
const codes = Object.keys(LOCALES);
const others = codes.filter((c) => c !== "en");

const group = (strings) => {
  const out = new Map();
  for (const [key, text] of Object.entries(strings)) {
    const base = baseOf(key);
    if (!out.has(base)) out.set(base, {});
    out.get(base)[FORM.test(key) ? key.match(FORM)[1] : "_"] = text;
  }
  return out;
};
const enGroups = group(en.strings);

test("every language has a name, a locale and its strings", () => {
  for (const code of codes) {
    const l = LOCALES[code];
    assert.ok(l.meta?.name, `${code}: meta.name`);
    assert.ok(["ltr", "rtl"].includes(l.meta.dir), `${code}: meta.dir`);
    assert.doesNotThrow(() => new Intl.DateTimeFormat(l.meta.locale), `${code}: meta.locale is not a valid locale`);
    assert.doesNotThrow(() => new Intl.DateTimeFormat(l.meta.timeLocale ?? l.meta.locale), `${code}: meta.timeLocale`);
    assert.doesNotThrow(() => new Intl.DateTimeFormat(l.meta.dateLocale ?? l.meta.locale), `${code}: meta.dateLocale`);
    for (const [key, text] of Object.entries(l.strings))
      assert.ok(typeof text === "string" && text.trim() !== "", `${code}: "${key}" is empty`);
  }
});

test("every other language has exactly the keys of English, with the plural forms its language needs", () => {
  for (const code of others) {
    const mine = group(LOCALES[code].strings);
    const missing = [...enGroups.keys()].filter((k) => !mine.has(k));
    const extra = [...mine.keys()].filter((k) => !enGroups.has(k));
    assert.deepEqual(missing, [], `${code}: missing keys (copy them from en.js)`);
    assert.deepEqual(extra, [], `${code}: keys that do not exist in en.js`);
    const categories = new Intl.PluralRules(LOCALES[code].meta.locale).resolvedOptions().pluralCategories;
    for (const [base, forms] of enGroups) {
      if (!("other" in forms)) continue; // not a plural key
      for (const cat of categories)
        assert.ok(cat in mine.get(base), `${code}: "${base}" needs a ".${cat}" form`);
    }
  }
});

test("{placeholders} are kept in every translation", () => {
  for (const code of others) {
    const mine = group(LOCALES[code].strings);
    for (const [base, enForms] of enGroups) {
      const forms = mine.get(base);
      if (!forms) continue;
      if ("_" in enForms) {
        assert.ok(same(placeholders(enForms._), placeholders(forms._)), `${code}: "${base}" must contain ${[...placeholders(enForms._)].map((p) => `{${p}}`).join(" ") || "no placeholders"}`);
        continue;
      }
      const required = placeholders(enForms.other);
      const allowed = new Set([...required, ...Object.values(enForms).flatMap((t) => [...placeholders(t)])]);
      for (const [form, text] of Object.entries(forms)) {
        const found = placeholders(text);
        for (const p of found) assert.ok(allowed.has(p), `${code}: "${base}.${form}" uses unknown {${p}}`);
        // "one" forms may spell the number out ("Eine Nachricht"), the others must show it
        if (form !== "one" && form !== "zero" && form !== "two")
          for (const p of required) assert.ok(found.has(p), `${code}: "${base}.${form}" is missing {${p}}`);
      }
    }
  }
});

test("every text the code asks for exists in English", () => {
  const files = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name !== "locales") walk(p);
      } else if (/\.(js|html)$/.test(e.name)) files.push(p);
    }
  };
  walk(path.join(root, "src"));
  const prefixes = /^(popup|history|format|exporter|list|card|stat|btn|state|firstRun|banner|toast|verb|tooltip|hint|time|options|settings|data|doc|gap|txt)\./;
  const used = new Set();
  for (const file of files) {
    if (file.endsWith(path.join("shared", "i18n.js"))) continue; // its comments show example keys
    const code = fs.readFileSync(file, "utf8");
    for (const m of code.matchAll(/["']([A-Za-z][A-Za-z0-9-]*(?:\.[A-Za-z0-9-]+)+)["']/g))
      if (prefixes.test(m[1]) && !/\.(js|css|html)$/.test(m[1])) used.add(m[1]);
    for (const m of code.matchAll(/data-i18n(?:-attr)?="([^"]+)"/g))
      for (const part of m[1].split(";")) used.add(part.includes(":") ? part.split(":")[1].trim() : part.trim());
  }
  assert.ok(used.size > 50, "the scan found the keys");
  const unknown = [...used].filter((k) => !enGroups.has(baseOf(k)) && !enGroups.has(k));
  assert.deepEqual(unknown, [], "keys used in the code but missing from src/locales/en.js");
});

test("every visible setting has its label (and help, and option names) in English", () => {
  for (const d of CONTENT_SCHEMA.filter((s) => s.level !== "hidden")) {
    assert.ok(en.strings[`settings.${d.key}.label`], `${d.key}: add "settings.${d.key}.label" to en.js`);
    if (d.help) assert.ok(en.strings[`settings.${d.key}.help`], `${d.key}: add "settings.${d.key}.help" to en.js`);
    if (d.type === "enum" && d.key !== "appearance.language")
      for (const o of d.validate.options)
        assert.ok(en.strings[`settings.${d.key}.option.${o}`], `${d.key}: add the name of option "${o}"`);
    if (d.unit) assert.ok(en.strings[`settings.unit.${d.unit}`], `unit "${d.unit}" needs a name`);
  }
});

test("the language picker lists every language file", () => {
  const def = CONTENT_SCHEMA.find((d) => d.key === "appearance.language");
  assert.deepEqual(def.validate.options, ["auto", ...codes]);
  assert.deepEqual(BASE_SCHEMA.find((d) => d.key === "appearance.language").validate.options, ["auto"]);
});

test("t(): placeholders, plurals, fallback to English, missing keys", () => {
  const locales = {
    en: { meta: { locale: "en" }, strings: { a: "Hi {name}", "n.one": "{count} item", "n.other": "{count} items", only: "English only", help: "Tokens: {platform}" } },
    ru: { meta: { locale: "ru" }, strings: { a: "Привет, {name}", "n.one": "{count} вещь", "n.few": "{count} вещи", "n.many": "{count} вещей", "n.other": "{count} вещи" } },
  };
  const t = createTranslator({ locales, lang: "ru" }).t;
  assert.equal(t("a", { name: "Ann" }), "Привет, Ann");
  assert.equal(t("n", { count: 1 }), "1 вещь");
  assert.equal(t("n", { count: 3 }), "3 вещи");
  assert.equal(t("n", { count: 5 }), "5 вещей");
  assert.equal(t("only"), "English only", "a missing text falls back to English");
  assert.equal(t("nope"), "nope", "a missing key shows the key, never nothing");
  assert.equal(t("help"), "Tokens: {platform}", "unknown {names} are left alone");
  assert.equal(createTranslator({ locales, lang: "xx" }).t("n", { count: 2 }), "2 items", "unknown language -> English");
  assert.equal(interpolate("{a}{b}", { a: 1 }), "1{b}");
});

test("pickLanguage: setting first, then the browser, close matches, English last", () => {
  const have = ["en", "de", "pt-BR", "zh-CN"];
  assert.equal(pickLanguage("de", have, ["fr"]), "de");
  assert.equal(pickLanguage("auto", have, ["fr", "de-AT"]), "de");
  assert.equal(pickLanguage("auto", have, ["pt-PT"]), "pt-BR");
  assert.equal(pickLanguage("auto", have, ["zh-TW"]), "zh-CN");
  assert.equal(pickLanguage("auto", have, ["fr"]), "en");
  assert.equal(pickLanguage("klingon", have, []), "en");
  assert.equal(pickLanguage("PT-br", have, []), "pt-BR");
});

test("the manifest's name and description are translated in _locales", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  const keys = [manifest.name, manifest.description].map((v) => v.match(/^__MSG_(\w+)__$/)?.[1]);
  assert.ok(keys.every(Boolean), "manifest name/description use __MSG_...__");
  assert.equal(manifest.default_locale, "en");
  for (const code of codes) {
    const file = path.join(root, "_locales", code.replace("-", "_"), "messages.json");
    if (!fs.existsSync(file)) {
      assert.notEqual(code, "en", "_locales/en/messages.json is required");
      continue; // optional for other languages: Chrome falls back to English
    }
    const messages = JSON.parse(fs.readFileSync(file, "utf8"));
    for (const k of keys) assert.ok(messages[k]?.message, `${code}: _locales message ${k}`);
    assert.ok(messages.extName.message.length <= 75, `${code}: extName is over 75 characters`);
    assert.ok(messages.extDescription.message.length <= 132, `${code}: extDescription is over 132 characters`);
  }
});
