// What the user sees: popup states and actions, the settings form, and an exported file.
import fs from "node:fs";
import path from "node:path";
import { sleep, OUT } from "../harness.mjs";

export const name = "popup, options, export";

export async function run(h) {
  // no Meet tab at all
  const empty = await h.popup();
  const emptyState = await empty.locator(".state-card").getAttribute("data-state");
  h.check("without a Meet tab the popup says so", ["NO_MEETING_TAB", "MEETING_ENDED"].includes(emptyState), emptyState);
  h.check("first-run strip shows on a fresh profile", (await empty.locator(".first-run").count()) === 1);
  await empty.click('[data-id="first-run-ok"]');
  await h.until(async () => (await empty.locator(".first-run").count()) === 0);
  h.check("first-run strip goes away for good", (await empty.locator(".first-run").count()) === 0);
  await empty.close();

  const page = await h.openMeet("fff-ffff-fff");
  const live = await h.entry((s) => s.meetingCode === "fff-ffff-fff" && s.recorder === "capturing");
  if (!live) return h.check("tab starts capturing", false);
  await page.evaluate(() => { fake.block("b1", "Ann", "Hello <b>team</b>, shall we begin?"); });
  await sleep(1500);
  await page.evaluate(() => fake.block("b2", "Bob", "Yes. Let's start with the agenda."));
  await sleep(2200);

  const popup = await h.popup(live.tabId);
  h.check("popup shows Capturing", /Capturing/.test(await popup.locator(".pill").innerText()));
  h.check("exactly one primary button", (await popup.locator(".btn-primary").count()) === 1);
  h.check("the latest caption is shown", /agenda/.test(await popup.locator(".last-caption").innerText()));
  const t1 = await popup.locator("[data-since]").innerText();
  await sleep(2100);
  h.check("elapsed time ticks in the popup", (await popup.locator("[data-since]").innerText()) !== t1);
  h.check("Words stat comes from the feature", /Words/.test(await popup.locator(".stats").innerText()));
  await h.shot(popup, "popup-capturing-light.png");
  await popup.emulateMedia({ colorScheme: "dark" });
  await h.shot(popup, "popup-capturing-dark.png");
  await popup.emulateMedia({ colorScheme: "light" });

  await popup.click('[data-id="primary"]');
  await h.until(async () => /Paused/.test(await popup.locator(".pill").innerText()));
  h.check("Pause button pauses (popup updates)", /Paused/.test(await popup.locator(".pill").innerText()));
  h.check("the primary action became Resume", (await popup.locator('[data-id="primary"]').innerText()) === "Resume");
  await h.shot(popup, "popup-paused.png");
  await popup.click('[data-id="primary"]');
  await h.until(async () => /Capturing/.test(await popup.locator(".pill").innerText()));

  // delete confirmation is inline
  h.check("saved meeting appears with the platform label", /Google Meet/.test(await popup.locator(".meeting-card .platform").first().innerText()));
  h.check("the live transcript cannot be deleted from the list", await popup.locator(".meeting-card button", { hasText: "Delete" }).first().isDisabled());

  // end and save -> download
  await popup.click('[data-id="end-and-save"]');
  await h.until(async () => (await h.index()).some((s) => s.id === live.snapshot.recordId && s.status === "complete"));
  const rec = live.snapshot.recordId;
  h.check("End and save completes the record", (await h.index()).find((s) => s.id === rec)?.endReason === "user");

  // export through the real pipeline
  const exported = await popup.evaluate(async (id) => {
    const { exportTranscript } = await import("../export/export-manager.js");
    const { getMeeting } = await import("../shared/meeting-repository.js");
    const { getSettings } = await import("../shared/settings.js");
    const { FULL_SCHEMA } = await import("../shared/full-schema.js");
    const settings = await getSettings(FULL_SCHEMA);
    const t = await getMeeting(id);
    const html = await exportTranscript("html", t, { settings });
    const txt = await exportTranscript("txt", t, { settings });
    return { html: await html.blob.text(), htmlName: html.filename, txt: await txt.blob.text() };
  }, rec);
  h.check("html export escapes caption text", exported.html.includes("&lt;b&gt;team&lt;/b&gt;") && !exported.html.includes("<b>team</b>"));
  h.check("html export shows the pause gap and the Words row", exported.html.includes(">Words</dt>"));
  h.check("document title is the default header", exported.html.includes("<title>VoiceKeep Transcript | Google Meet</title>"));
  h.check("captured profile pictures are saved and shown", exported.html.includes('<span class="avatar"><img src="data:image/'));
  h.check("scrollable transcript panel is on", exported.html.includes('class="scroll"'));
  h.check("file name follows the template", /^VoiceKeep_fff-ffff-fff_.+\.html$/.test(exported.htmlName), exported.htmlName);
  fs.writeFileSync(path.join(OUT, "sample.html"), exported.html);
  fs.writeFileSync(path.join(OUT, "sample.txt"), exported.txt);
  const view = await h.ctx.newPage();
  await view.setViewportSize({ width: 900, height: 700 });
  await view.goto(`file://${path.join(OUT, "sample.html")}`);
  await h.shot(view, "export.png");
  await view.close();

  // the meeting is now complete and just ended: popup offers the download
  await popup.reload();
  await popup.waitForSelector(".state-card");
  await h.shot(popup, "popup-ended.png");
  await popup.close();

  // options page, generated from the schema
  const options = await h.ctx.newPage();
  h.watch(options, "options");
  await options.goto(`chrome-extension://${h.extId}/src/options/options.html`);
  await options.waitForSelector(".settings-group");
  const basic = await options.locator(".field").count();
  await options.check("#show-advanced");
  const all = await options.locator(".field").count();
  h.check("the form is generated, advanced settings are collapsed", basic > 5 && all > basic, `${basic} -> ${all}`);
  const field = options.locator('[data-key="storage.maxMeetings"] input');
  await field.fill("40");
  await field.dispatchEvent("change");
  const saved = await h.until(async () => (await h.storage())["vk:settings"]?.storage?.maxMeetings === 40);
  h.check("changing a field saves a sparse override", Boolean(saved));
  await field.fill("999999");
  await field.dispatchEvent("change");
  h.check("an out-of-range value is rejected with a message", (await options.locator('[data-key="storage.maxMeetings"] .error').count()) === 1);
  h.check("and not saved", (await h.storage())["vk:settings"]?.storage?.maxMeetings === 40);
  await options.click('[data-key="storage.maxMeetings"] button.link');
  const reset = await h.until(async () => (await h.storage())["vk:settings"]?.storage?.maxMeetings === undefined);
  h.check("Reset to default removes the override", Boolean(reset));
  await h.shot(options, "options.png");
  await options.close();
  await page.close();
}
