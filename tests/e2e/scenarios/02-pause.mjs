// The pause leak from 0.2.0: words spoken while paused must not reach the earlier entry.
import { sleep } from "../harness.mjs";

export const name = "pause and resume";

export async function run(h) {
  const page = await h.openMeet("bbb-bbbb-bbb");
  const live = await h.entry((s) => s.meetingCode === "bbb-bbbb-bbb" && s.recorder === "capturing");
  if (!live) return h.check("tab starts capturing", false);
  const { tabId } = live;

  await page.evaluate(() => fake.block("b1", "Ann", "before the pause"));
  await sleep(1800);
  const paused = await h.cmd(tabId, "session/pause");
  h.check("pause command answers ok with a snapshot", paused?.ok && paused.data.snapshot.recorder === "paused");

  await page.evaluate(() => fake.block("b1", "Ann", "before the pause and a lot more said while paused"));
  await page.evaluate(() => fake.block("b2", "Zed", "someone else talking while paused"));
  await sleep(2000);
  const resumed = await h.cmd(tabId, "session/resume");
  h.check("resume command answers ok", resumed?.ok && resumed.data.snapshot.recorder === "capturing");
  await sleep(1500);
  await page.evaluate(() => fake.block("b4", "Cy", "fresh speech after resume"));
  await sleep(2000);

  await h.cmd(tabId, "session/save-now");
  const lines = await h.lines(live.snapshot.recordId);
  console.log("      entries:", JSON.stringify(lines));
  h.check("entry from before the pause is unchanged", lines.includes("Ann: before the pause"));
  h.check("nothing spoken while paused was saved", !lines.some((l) => /while paused|Zed/.test(l)));
  h.check("speech after resume is captured", lines.includes("Cy: fresh speech after resume"));

  const t = await h.meeting(live.snapshot.recordId);
  h.check("the pause is recorded as a gap", t.meta.gaps.some((g) => g.reason === "paused" && g.to), JSON.stringify(t.meta.gaps));

  // a retried command (same id) is applied once
  const id = crypto.randomUUID();
  const send = () => h.sw.evaluate(async ([tab, rid]) => chrome.tabs.sendMessage(tab, { v: 1, type: "session/pause", id: rid, payload: {}, sentAt: Date.now() }), [tabId, id]);
  const a = await send();
  const b = await send();
  h.check("a repeated command id returns the same answer", a.ok && b.ok && JSON.stringify(a.data.snapshot.gaps) === JSON.stringify(b.data.snapshot.gaps));
  await h.cmd(tabId, "session/resume");
  await page.close();
}
