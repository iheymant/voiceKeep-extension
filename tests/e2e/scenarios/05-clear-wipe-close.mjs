// Clear + Undo, deletion from outside, and closing the tab mid-call.
import { sleep } from "../harness.mjs";

export const name = "clear, undo, wipe, tab close";

export async function run(h) {
  const page = await h.openMeet("eee-eeee-eee");
  const live = await h.entry((s) => s.meetingCode === "eee-eeee-eee" && s.recorder === "capturing");
  if (!live) return h.check("tab starts capturing", false);
  const { tabId } = live;
  const first = live.snapshot.recordId;

  await page.evaluate(() => fake.block("b1", "Ann", "keep me"));
  await sleep(1800);
  await h.cmd(tabId, "session/save-now");

  const cleared = await h.cmd(tabId, "session/clear");
  const second = cleared.data.snapshot.recordId;
  h.check("Clear starts a new record", cleared.ok && second !== first);
  h.check("the old record stays during the undo window", Boolean(await h.meeting(first)));

  await page.evaluate(() => fake.block("b5", "Bob", "said after clear"));
  await sleep(2400);
  const undone = await h.cmd(tabId, "session/undo-clear", { undoToken: cleared.data.undoToken });
  h.check("Undo is accepted", undone.ok);
  await sleep(500);
  await h.cmd(tabId, "session/save-now");
  const lines = await h.lines(first);
  console.log("      after undo:", JSON.stringify(lines));
  h.check("undo restores the old entries and merges the new ones", lines.includes("Ann: keep me") && lines.includes("Bob: said after clear"));
  await sleep(500);
  h.check("the interim record is removed", !(await h.index()).some((s) => s.id === second));

  // second clear, no undo: the old record goes after the window
  const again = await h.cmd(tabId, "session/clear");
  const third = again.data.snapshot.recordId;
  h.check("second Clear works", again.ok && third !== first);
  const gone = await h.until(async () => !(await h.meeting(first)), { ms: 12_000 });
  h.check("the cleared record is deleted once the undo window passes", Boolean(gone));

  // deleted from outside (options page / other tab): a new record, not a silent resurrection
  await page.evaluate(() => fake.block("b6", "Cy", "before the wipe"));
  await sleep(2600);
  await h.sw.evaluate(async (id) => {
    await chrome.storage.local.remove(`vk:meeting:${id}`);
  }, third);
  const wiped = await h.entry((s) => s.wipedAt && s.recordId !== third, { ms: 6000 });
  h.check("storage wipe is detected and a new record starts", Boolean(wiped));
  if (wiped) {
    const popup = await h.popup(tabId);
    h.check("popup tells the user", /deleted/i.test(await popup.locator(".banner").first().innerText()));
    await popup.close();
  }

  // closing the tab mid-call marks the record complete
  await page.evaluate(() => fake.block("b7", "Dee", "saved before the tab closes"));
  await sleep(4000); // settle delay + save debounce
  const current = (await h.entry((s) => s.meetingCode === "eee-eeee-eee")).snapshot.recordId;
  await page.close();
  const closed = await h.until(async () => (await h.index()).find((s) => s.id === current)?.endReason === "navigated" || (await h.index()).find((s) => s.id === current)?.endReason === "tab-closed", { ms: 8000 });
  const sum = (await h.index()).find((s) => s.id === current);
  h.check("closing the tab marks the meeting complete", Boolean(closed) && sum.status === "complete", `${sum?.status}/${sum?.endReason}`);
  h.check("the closed tab leaves the registry", !(await h.live()).some((e) => e.tabId === tabId));
}
