// Captions look on but the parser reads nothing: visible as a state, diagnostics available, no caption text leaks.
import { sleep } from "../harness.mjs";

export const name = "unreadable captions";

export async function run(h) {
  const page = await h.openMeet("ddd-dddd-ddd");
  const live = await h.entry((s) => s.meetingCode === "ddd-dddd-ddd" && s.recorder === "capturing");
  if (!live) return h.check("tab starts capturing", false);

  await page.evaluate(() => fake.block("b1", "Ann", "readable at first"));
  await sleep(1800);
  await page.evaluate(() => { fake.remove("b1"); fake.broken("SECRET-CAPTION-TEXT that no selector matches"); });
  const broken = await h.entry((s) => s.meetingCode === "ddd-dddd-ddd" && s.captions === "unreadable", { ms: 15_000 });
  h.check("unreadable captions are reported (not silently empty)", Boolean(broken));

  const diag = await h.cmd(live.tabId, "session/diagnostics");
  h.check("diagnostics answer with text", diag?.ok && /Parser: failing/.test(diag.data.text), diag?.data?.text?.split("\n")[3]);
  h.check("diagnostics contain no caption text or names", !/SECRET|Ann/.test(diag?.data?.text ?? ""));
  h.check("diagnostics list selector groups", /captionContainer: 1/.test(diag?.data?.text ?? ""));

  const popup = await h.popup(live.tabId);
  h.check("popup says it can't read captions", /can't read/i.test(await popup.locator(".state-card").innerText()));
  h.check("popup's primary action is Copy diagnostics", (await popup.locator('[data-id="primary"]').innerText()) === "Copy diagnostics");
  await h.shot(popup, "popup-broken.png");
  await popup.close();

  await page.evaluate(() => { fake.clearBroken(); fake.block("b2", "Ann", "readable again"); });
  const fixed = await h.entry((s) => s.meetingCode === "ddd-dddd-ddd" && s.captions === "on", { ms: 9000 });
  h.check("recovers by itself when the captions are readable", Boolean(fixed));
  await page.close();
}
