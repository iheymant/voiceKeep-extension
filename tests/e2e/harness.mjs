// Shared setup for the browser scenarios. Copies the extension to a temp folder and patches
// ONLY the page-state selectors there, so the real selectors.js is never changed by tests.
import { chromium } from "playwright";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const root = path.resolve(here, "../..");
export const OUT = process.env.VK_E2E_OUT ?? path.join(os.tmpdir(), "vk-e2e-out");
fs.mkdirSync(OUT, { recursive: true });

const TEST_SELECTORS = {
  inCall: ['[data-test="leave"]'],
  lobby: ['[data-test="join"]'],
  ended: ['[data-test="ended"]'],
  avatar: ['img'],
};

function stageExtension() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "vk-ext-"));
  for (const name of ["manifest.json", "src", "assets"]) fs.cpSync(path.join(root, name), path.join(dir, name), { recursive: true });
  const file = path.join(dir, "src/content/platforms/meet/selectors.js");
  let code = fs.readFileSync(file, "utf8");
  for (const [group, list] of Object.entries(TEST_SELECTORS)) {
    const re = new RegExp(`(\\n  ${group}: )\\[\\],`);
    if (!re.test(code)) throw new Error(`selectors.js: group "${group}" is not empty any more; update the e2e harness`);
    code = code.replace(re, `$1${JSON.stringify(list)},`);
  }
  fs.writeFileSync(file, code);
  return dir;
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function launch() {
  const extDir = stageExtension();
  const userDir = fs.mkdtempSync(path.join(os.tmpdir(), "vk-e2e-"));
  const ctx = await chromium.launchPersistentContext(userDir, {
    channel: "chromium",
    headless: true,
    args: [`--disable-extensions-except=${extDir}`, `--load-extension=${extDir}`],
  });
  const fakeMeet = fs.readFileSync(path.join(here, "fake-meet/page.html"), "utf8");
  await ctx.route("https://meet.google.com/**", (r) => r.fulfill({ status: 200, contentType: "text/html", body: fakeMeet }));

  let [sw] = ctx.serviceWorkers();
  sw ??= await ctx.waitForEvent("serviceworker");
  const extId = new URL(sw.url()).host;
  const errors = [];
  const results = [];

  const h = {
    ctx, sw, extId, errors, results,
    check(name, pass, detail = "") {
      results.push({ name, pass: Boolean(pass) });
      console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  " + detail : ""}`);
    },
    watch(page, label) {
      page.on("console", (m) => { if (m.type() === "error") errors.push(`${label}: ${m.text()}`); });
      page.on("pageerror", (e) => errors.push(`${label}: ${e}`));
    },
    async openMeet(code = "abc-defg-hij") {
      const page = await ctx.newPage();
      h.watch(page, `meet ${code}`);
      await page.goto(`https://meet.google.com/${code}`);
      return page;
    },
    async until(fn, { ms = 8000, step = 150 } = {}) {
      const end = Date.now() + ms;
      for (;;) {
        const v = await fn();
        if (v) return v;
        if (Date.now() > end) return null;
        await sleep(step);
      }
    },
    storage: (area = "local") => sw.evaluate(async (a) => chrome.storage[a].get(null), area),
    async live() { return (await h.storage("session"))["vk:live"] ?? []; },
    async index() { return (await h.storage())["vk:index"] ?? []; },
    async meeting(id) { return (await h.storage())[`vk:meeting:${id}`] ?? null; },
    async lines(id) { return ((await h.meeting(id))?.entries ?? []).map((e) => `${e.speaker}: ${e.text}`); },
    async setSettings(overrides) {
      await sw.evaluate(async (o) => chrome.storage.local.set({ "vk:settings": { _v: 1, ...o } }), overrides);
    },
    /** Send a protocol request to a tab, as the popup would. */
    cmd: (tabId, type, payload = {}) =>
      sw.evaluate(
        async ([id, t, p]) =>
          chrome.tabs.sendMessage(id, { v: 1, type: t, id: crypto.randomUUID(), payload: p, sentAt: Date.now() }),
        [tabId, type, payload],
      ),
    /** The registry entry for the Meet tab; waits for it. */
    async entry(pred = () => true, opts) {
      return h.until(async () => (await h.live()).find((e) => pred(e.snapshot)), opts);
    },
    async popup(tabId) {
      const p = await ctx.newPage();
      h.watch(p, "popup");
      await p.goto(`chrome-extension://${extId}/src/popup/popup.html${tabId ? `?tabId=${tabId}` : ""}`);
      await p.waitForSelector(".state-card");
      return p;
    },
    shot: (page, name) => page.screenshot({ path: path.join(OUT, name) }),
    async close() { await ctx.close(); },
  };
  return h;
}
