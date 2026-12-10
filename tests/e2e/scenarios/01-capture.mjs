// Captions in, transcript out: revision overwrite, interleaving, removal before debounce, registry and badge.
import { sleep } from "../harness.mjs";

export const name = "capture basics";

export async function run(h) {
  const page = await h.openMeet("aaa-aaaa-aaa");
  const live = await h.entry((s) => s.meetingCode === "aaa-aaaa-aaa" && s.recorder === "capturing");
  h.check("tab registers with the worker and starts capturing", Boolean(live), live && `${live.snapshot.page}/${live.snapshot.captions}`);
  if (!live) return;

  await page.evaluate(() => fake.block("b1", "Ann", "their house is"));
  await sleep(300);
  await page.evaluate(() => fake.block("b1", "Ann", "There house is big."));
  await sleep(300);
  await page.evaluate(() => fake.block("b2", "Bob", "wait"));
  await sleep(300);
  await page.evaluate(() => fake.block("b2", "Bob", "wait a second please"));
  await sleep(2200);
  await page.evaluate(() => fake.block("b3", "Ann", "last words before removal"));
  await sleep(250);
  await page.evaluate(() => fake.remove("b3"));
  await sleep(400);

  await h.cmd(live.tabId, "session/save-now");
  const id = live.snapshot.recordId;
  const lines = await h.lines(id);
  console.log("      entries:", JSON.stringify(lines));
  h.check("revision overwrote the earlier text", lines.includes("Ann: There house is big.") && !lines.includes("Ann: their house is"));
  h.check("Bob captured once", lines.filter((l) => l.startsWith("Bob:")).length === 1 && lines.includes("Bob: wait a second please"));
  h.check("a block removed before the debounce is still saved", lines.includes("Ann: last words before removal"));
  h.check("order follows speech start", lines[0].startsWith("Ann: There") && lines[1].startsWith("Bob:"));

  const t = await h.meeting(id);
  h.check("record is v2 and still recording", t.version === 2 && t.status === "recording", `${t.version}/${t.status}`);
  h.check("word-count feature wrote meta.wordCount", typeof t.meta.wordCount === "number" && t.meta.wordCount > 5, String(t.meta.wordCount));
  const index = (await h.index()).find((s) => s.id === id);
  h.check("index summary has status and size", index?.status === "recording" && index.bytes > 0);

  const fresh = await h.entry((s) => s.counters.entries >= 3);
  h.check("worker mirror carries the counters", Boolean(fresh), fresh && JSON.stringify(fresh.snapshot.counters));

  const badge = await h.sw.evaluate((tabId) => chrome.action.getBadgeText({ tabId }), live.tabId);
  h.check("toolbar badge says REC for this tab", badge === "REC", badge);
  await page.close();
}
