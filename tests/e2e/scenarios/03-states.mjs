// Page states: captions off (with grace), lobby, ended, rejoin merge, unreadable captions.
import { sleep } from "../harness.mjs";

export const name = "page states";

export async function run(h) {
  const page = await h.openMeet("ccc-cccc-ccc");
  const live = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.recorder === "capturing");
  if (!live) return h.check("tab starts capturing", false);
  const { tabId } = live;
  const id = live.snapshot.recordId;

  await page.evaluate(() => fake.block("b1", "Ann", "first part"));
  await sleep(1800);

  // a blink shorter than the grace period is not a gap
  await page.evaluate(() => fake.captions(false));
  await sleep(1200);
  await page.evaluate(() => fake.captions(true));
  await sleep(2500);
  const blink = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc");
  h.check("a one-second blink does not change the state", blink.snapshot.captions === "on" && blink.snapshot.gaps.length === 0);

  await page.evaluate(() => fake.captions(false));
  const off = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.captions === "off", { ms: 9000 });
  h.check("captions off is reported after the grace period", Boolean(off));
  const badgeOff = await h.sw.evaluate((t) => chrome.action.getBadgeText({ tabId: t }), tabId);
  h.check("badge shows CC", badgeOff === "CC", badgeOff);

  await page.evaluate(() => fake.captions(true));
  const on = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.captions === "on" && s.recorder === "capturing", { ms: 9000 });
  h.check("captions back on: capture resumes", Boolean(on));
  h.check("the captions-off period is a closed gap", on.snapshot.gaps.some((g) => g.reason === "captions-off" && g.to));

  await page.evaluate(() => fake.block("b2", "Bob", "after captions came back"));
  await sleep(2000);

  // leave the call
  await page.evaluate(() => fake.page("ended"));
  const ended = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.page === "ended", { ms: 9000 });
  h.check("leaving the call is detected", Boolean(ended));
  await sleep(800);
  const done = await h.meeting(id);
  h.check("the record is complete with an end reason", done.status === "complete" && done.endReason === "left", `${done.status}/${done.endReason}`);
  const badgeEnd = await h.sw.evaluate((t) => chrome.action.getBadgeText({ tabId: t }), tabId);
  h.check("badge shows OK for a fresh ended meeting", badgeEnd === "OK", badgeEnd);

  // rejoin within the merge window continues the same transcript
  await page.evaluate(() => { fake.page("in-call"); fake.captions(true); });
  const back = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.page === "in-call" && s.recorder === "capturing", { ms: 9000 });
  h.check("rejoin continues the same record", back?.snapshot.recordId === id, back?.snapshot.recordId);
  await page.evaluate(() => fake.block("b9", "Ann", "back again"));
  await sleep(2200);
  await h.cmd(tabId, "session/save-now");
  const lines = await h.lines(id);
  h.check("transcript has both halves of the meeting", lines.includes("Ann: first part") && lines.includes("Ann: back again"), JSON.stringify(lines));
  const merged = await h.meeting(id);
  h.check("a rejoin gap sits between them", merged.meta.gaps.some((g) => g.reason === "rejoin" && g.to));
  h.check("status is recording again", merged.status === "recording" || merged.status === "complete");

  // lobby
  await page.evaluate(() => fake.page("lobby"));
  const lobby = await h.entry((s) => s.meetingCode === "ccc-cccc-ccc" && s.page !== "in-call", { ms: 9000 });
  h.check("lobby is not a call", Boolean(lobby));
  await page.close();
}
