# Real Meet checklist

The automated tests use a stand-in page, so they can't tell you whether Meet itself changed. Run this against a real meeting (two people, or one person plus a second device) before a release and after any change to `selectors.js`. Tick each line and write down anything that surprises you.

Setup: load the unpacked extension, reload any open Meet tabs, and start debug logging if needed (see FIXING-SELECTORS.md).

- [ ] Popup on the Meet home page says you are on Meet, not in a call.
- [ ] Join a call with captions off: popup says captions are off, and the badge shows CC after a few seconds.
- [ ] Turn captions on: capture starts by itself, the badge shows REC, and entries rise while someone talks.
- [ ] Press **Copy diagnostics**: every selector group you rely on shows a number above 0.
- [ ] Let one person talk for more than a minute without stopping: no lost words at the start of the entry.
- [ ] Two people talk over each other: both are captured, speakers correct.
- [ ] A sentence being corrected by Meet produces one entry, not several.
- [ ] Pause, talk for 20 seconds, resume: nothing from the paused time was saved, and the earlier entry is unchanged.
- [ ] Turn captions off for 30 seconds and on again: the transcript continues, and the export shows a "captions were off" marker.
- [ ] Reload the Meet tab mid-call while paused: it stays paused.
- [ ] Leave the call: popup shows "Meeting ended", download works, and the file opens and prints.
- [ ] Rejoin within 5 minutes: the same transcript continues with a rejoin gap.
- [ ] Lobby: sitting in the lobby saves nothing.
- [ ] Switch Meet's UI language and repeat the first three items.
- [ ] Update the extension (reload it from chrome://extensions) during a call: the tab shows the reload notice and nothing captured so far is lost.
- [ ] (After filling `avatar`) Diagnostics shows `avatar` above 0, and the downloaded document shows each person's picture. Someone without a photo shows initials.
- [ ] In the downloaded document: scroll the transcript panel, search for a word, click a participant to filter, then Print / Save as PDF and check that all entries print as normal pages.
- [ ] Clear, then Undo within 8 seconds: the old entries are back.
- [ ] Close the tab mid-call: the meeting appears in the list, marked complete.

The groups `inCall`, `lobby`, `ended` and `captionsButtonOff` are still empty in `selectors.js`, so the lobby and leave-call items can't pass until they are filled in. That is expected. See FIXING-SELECTORS.md.
