// core/ is the layer every other part depends on, so it must stay free of the browser.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const coreDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src/core");
const files = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]));

const FORBIDDEN = [
  [/\bchrome\./, "chrome.*"],
  [/\bdocument\b/, "document"],
  [/\bwindow\b/, "window"],
  [/\bnavigator\b/, "navigator"],
  [/\bsetTimeout\b|\bsetInterval\b/, "timers"],
  [/\bDate\.now\b|\bnew Date\(\)/, "reading the clock"],
  [/\bMath\.random\b|\bcrypto\./, "randomness (ids are passed in)"],
];

test("core/ has no browser, clock or randomness access, and imports only from core/", () => {
  for (const file of files(coreDir).filter((f) => f.endsWith(".js"))) {
    const code = fs.readFileSync(file, "utf8").replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/"[^"\n]*"/g, '""');
    const rel = path.relative(coreDir, file);
    for (const [re, label] of FORBIDDEN) assert.ok(!re.test(code), `${rel} uses ${label}`);
    for (const m of code.matchAll(/from\s+"([^"]+)"/g)) {
      const target = path.resolve(path.dirname(file), m[1]);
      assert.ok(target.startsWith(coreDir), `${rel} imports ${m[1]} from outside core/`);
    }
  }
});
