// End-to-end run in real Chromium. Loads the extension, serves a stand-in Meet page
// (tests/e2e/fake-meet) for https://meet.google.com/*, and runs the scenarios in order.
//   node tests/e2e/run.mjs [filter]      screenshots go to $VK_E2E_OUT (default: temp folder)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { launch, OUT } from "./harness.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const filter = process.argv[2];
const files = fs.readdirSync(path.join(here, "scenarios")).filter((f) => f.endsWith(".mjs") && (!filter || f.includes(filter))).sort();

const h = await launch();
try {
  // short timers so the scenarios do not wait out the production defaults
  await h.setSettings({ capture: { unreadableAfterMs: 5000 } });
  for (const file of files) {
    const scenario = await import(`./scenarios/${file}`);
    console.log(`\n== ${scenario.name}`);
    try {
      await scenario.run(h);
    } catch (err) {
      h.check(`${scenario.name}: ran to the end`, false, err.stack.split("\n").slice(0, 3).join(" | "));
    }
  }
} finally {
  h.check("no uncaught errors in any page", h.errors.length === 0, h.errors.slice(0, 3).join(" | "));
  await h.close();
}
const failed = h.results.filter((r) => !r.pass).length;
console.log(failed ? `\n${failed} FAILED` : `\nALL ${h.results.length} PASSED`, `(screenshots: ${OUT})`);
process.exit(failed ? 1 : 0);
