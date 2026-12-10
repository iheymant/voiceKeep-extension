# Changelog

## [0.2.14] - 2026-12-10

- Added docs and tests for public accessibility.

## [0.2.13] - 2026-12-09

- Remove Beta tag from UI.
- Fix StorageUsed for meetings not showing issue.

## [0.2.12] - 2026-12-09

- Released Stable version

## [0.2.11] - 2026-12-09

### Fixed

- Fixed Meeting Saving/Pausing/LastCaption and other functionality issue due to file import issue.
- Improved UI wording for Dismiss button to "Done".

## [0.2.1] - 2026-12-08

### New

- Added Voicekeep related link in exported document.


## [0.2.0] - 2026-12-08

A full rewrite of how VoiceKeep captures, stores and exports meetings. Existing data is migrated automatically on update.

### Popup

- The popup now follows ten clear states: not in a meeting, meeting in another tab, on Meet, captions off, ready, capturing, paused, can't read captions, meeting ended, and reload needed. Each state has one main action and short, plain text.
- Start/Stop controls. Capture still starts automatically by default, as before.
- A short first-run strip for new installs.
- A reload notice when the extension is updated while a Meet tab is open.
- Clear starts a new record and offers Undo for 8 seconds.
- The saved-meetings list shows live meetings and meetings not yet downloaded, with an inline delete confirmation.
- Download format menu and a live status line.
- Banners when storage is full or saving fails.

### Capturing

- Revised captions now overwrite their entry instead of adding a duplicate. Set `merge.mode` to `"append-delta"` to get the old behavior back.
- Fixed: words spoken while paused could overwrite the entry written just before the pause.
- Pauses, captions-off periods and rejoins are recorded as gaps and shown in exports.
- Rejoining within 5 minutes continues the same transcript.
- Closing the tab mid-call, or restarting the browser, now marks the meeting as complete or interrupted instead of leaving it stuck on "recording".
- Capture no longer depends on the "Turn off captions" button. If it disappears, capture continues and the popup and console explain what is going on.
- Meetings follow the meeting code in the URL during single-page navigation. (0.1.1 kept the first meeting's id after navigating.)
- Timestamps are stored as epoch milliseconds (they used to be a locale string without a date).

### Export

- Redesigned HTML export: top bar, title and subtitle, fact cards, participant strip, and a scrollable transcript panel with search, a speaker filter and a timestamps toggle. Works in light and dark. Print / Save as PDF expands the panel into normal pages.
- Profile pictures next to every speaker. They are captured from the call as small images and stored with the transcript. When there is no picture, initials on a colored circle are used. This needs the new `avatar` selector group, which is empty until filled in (see `docs/FIXING-SELECTORS.md`).
- Customizable header: title (default "VoiceKeep Transcript | Google Meet"), subtitle, brand name, footer and accent color, all under Settings > Export, with `{token}` placeholders. The plain-text export and Copy as text use the same title.
- Exports are fully offline (the Google Fonts request is gone), show the real meeting date and participant names, and group entries by speaker turn.
- "Copy as text" export.
- File names follow a template setting.
- Exported HTML uses `dir="auto"` so right-to-left text displays correctly.
- New guide: `docs/CUSTOMIZING-THE-EXPORT.md`.

### Settings and storage

- A real settings page, generated from one schema, with validation, reset, import and export of settings, storage usage, download all and delete all.
- New settings: capture profile pictures, show pictures, scrollable transcript.
- Optional "delete the oldest meeting when full".
- Storage is now one key per meeting plus an index (schema 3). Migration is resumable and keeps a backup of what it touched for 30 days. Data from 0.1.x is covered.
- Transcripts are now v2 (adds `status`, `endReason` and gaps). Old v1 records are read as v2 and are not rewritten.

### Under the hood

- `src/core/` holds the pure logic (tab state machine, popup state, protocol, settings schema, migrations, export model) and may not use browser APIs. A test enforces this.
- The service worker keeps a registry of live tabs over a long-lived port and mirrors it to `storage.session`. The popup reads that instead of polling tabs.
- Messages use a versioned envelope with error codes, timeouts and de-duplicated commands.
- Features are descriptors with isolated failures. The Words row now comes from the word-count feature instead of the exporter.
- Exporters take a model (`contract: 2`). The old transcript-based interface still works (`contract: 1`).
- Tests: state machine with random sequences, popup state, settings, protocol, migrations, merge strategy, adapter conformance, and a Chromium run against a stand-in Meet page.
- Permissions are unchanged (`storage` only). `web_accessible_resources` was added for the module loader, limited to `meet.google.com`.

### Not included yet

- AI summary, transcript search, the Markdown exporter, `enable-captions`, and the 0.2.0 message aliases.
- The `inCall`, `lobby`, `ended`, `captionsButtonOff`, `title`, `roster` and `avatar` selectors are empty. They need to be taken from the live Meet page. Until then the extension falls back to the caption area alone, and speakers show initials instead of pictures.

### Design notes

- There is no separate PUBLISH effect. The session publishes snapshots whenever its state changes.
- Popup views return small specs that a single component renders, instead of building DOM themselves.
- Badge text is plain ASCII: REC, II, GO, CC, !, OK, UPD.

### What moved where (0.1.1 to 0.2.0)

| 0.1.1 | 0.2.0 |
|---|---|
| `scripts/content.js`: `[aria-label="Captions"]`, children, `:nth-child` positions | `src/content/platforms/meet/selectors.js` (marked VERIFY) |
| `extractCaptions()` | `meet/caption-parser.js` |
| `manageObserver()`, `MutationObserver`, `setInterval(…, 2000)` | `meet/caption-observer.js` |
| `captionsAreEnabled()` | `selectors.captionsEnabledIndicator`, diagnostics only |
| `processCaptions()` per-speaker `setTimeout(1200)` and prefix diff | `transcript/merge-strategy.js` (`capture.stabilityDelayMs`, `merge.*`) |
| `transcript`, `currentMeeting`, `saveTranscript()` | `transcript/transcript-store.js` |
| `addTranscript()` | removed (dead code, never called, duplicate of `saveTranscript`) |
| `saveMeeting()`, 10 s `setInterval`, `beforeunload` / `visibilitychange` | `transcript/autosaver.js`, `content/index.js`, `shared/meeting-repository.js` |
| `generateVoiceKeepMeetingId()`, `generateDocumentTitle()` | `shared/utils/filename.js`, `content/session.js` (title) |
| `cleanText()` | `shared/utils/text.js` |
| `popup/popup.js` `getMeetings()` | `shared/meeting-repository.js` |
| `escapeHTML()`, `sanitizeFilename()` | `shared/utils/text.js` |
| `formatTime()` and the four duplicated time formats | `shared/utils/time.js` |
| `generateTranscriptHTML()` | `export/formats/html-exporter.js` and `export/templates/*` |
| `downloadHTMLTranscript()` | `export/export-manager.js` and `shared/utils/download.js` |
| capture state in `content/session.js` | `core/tab-machine.js`, run by `content/session.js` |
| group-by-speaker logic | `core/group-turns.js` |
| hard-coded Words row in the HTML exporter | `features/word-count/` `onExport` hook |
| default settings | `core/settings-schema.js` |
| `popup/popup.html`, `popup.css` | `src/popup/*` (rewritten on `styles/tokens.css`) |
| placeholder options page | `src/options/`, generated from the schema |
| (none) | `background/service-worker.js`, `background/registry.js`, `core/*`, `features/`, `shared/{messages,settings,logger,platforms}.js` |

## 0.1.1

- Fixed transcribed meetings not showing properly for downloading (23-06-2026).
- Improved history rendering; minor UI improvements (18-07-2026).

## 0.1.0 (14-06-2026)

- Initial Chrome Web Store submission: capture Google Meet captions, save locally in Chrome storage, export as `.html`.
