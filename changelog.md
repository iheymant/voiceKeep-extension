# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.15] - 2026-12-14

### Added

- Multi language support (de, es , fr , hi , ja , Ko , pt_BR , ru , zh_CN).

### Fixed

- Docs and other *.md readble files improved.

## [0.2.14] - 2026-12-10

### Added

- Docs and tests for public accessibility.

## [0.2.13] - 2026-12-09

### Changed

- Removed the Beta tag from the UI.

### Fixed

- Meetings not showing their storage used.

## [0.2.12] - 2026-12-09

### Changed

- First stable release.

## [0.2.11] - 2026-12-09

### Changed

- Reworded the Dismiss button to "Done".

### Fixed

- Saving, pausing, last caption and related features broke because of a file import issue.

## [0.2.1] - 2026-12-08

### Added

- VoiceKeep link in the exported document.

## [0.2.0] - 2026-12-08

Full rewrite of capturing, storing and exporting. Existing data is migrated automatically on update.

### Added

- Popup with ten states: not in a meeting, meeting in another tab, on Meet, captions off, ready, capturing, paused, can't read captions, meeting ended, and reload needed. Each state has one main action and short, plain text.
- Start and Stop controls. Capture still starts automatically by default.
- First-run strip for new installs.
- Reload notice when the extension is updated while a Meet tab is open.
- Clear starts a new record and offers Undo for 8 seconds.
- Saved meetings list shows live meetings and meetings not yet downloaded, with an inline delete confirmation.
- Download format menu and a live status line in the popup.
- Banners when storage is full or saving fails.
- Pauses, captions-off periods and rejoins are recorded as gaps and shown in exports.
- Rejoining within 5 minutes continues the same transcript.
- Redesigned HTML export: top bar, title and subtitle, fact cards, participant strip, and a scrollable transcript panel with search, a speaker filter and a timestamps toggle. Works in light and dark. Print / Save as PDF expands the panel into normal pages.
- Profile pictures next to every speaker, captured from the call as small images and stored with the transcript. Initials on a colored circle are used when there is no picture. Needs the new `avatar` selector group (see `docs/FIXING-SELECTORS.md`).
- Customizable export header: title (default "VoiceKeep Transcript | Google Meet"), subtitle, brand name, footer and accent color, all under Settings > Export, with `{token}` placeholders. The plain-text export and Copy as text use the same title.
- "Copy as text" export.
- File name template setting.
- Settings page generated from one schema, with validation, reset, import and export of settings, storage usage, download all and delete all.
- New settings: capture profile pictures, show pictures, scrollable transcript.
- Optional "delete the oldest meeting when full".
- Service worker registry of live tabs, kept over a long-lived port and mirrored to `storage.session`.
- Versioned message envelope with error codes, timeouts and de-duplicated commands.
- Tests: state machine with random sequences, popup state, settings, protocol, migrations, merge strategy, adapter conformance, and a Chromium run against a stand-in Meet page.
- Guide: `docs/CUSTOMIZING-THE-EXPORT.md`.

### Changed

- Revised captions now overwrite their entry instead of adding a duplicate. Set `merge.mode` to `"append-delta"` for the old behavior.
- Capture no longer depends on the "Turn off captions" button. If it disappears, capture continues and the popup and console explain what is going on.
- Closing the tab mid-call, or restarting the browser, marks the meeting as complete or interrupted instead of leaving it on "recording".
- Meetings follow the meeting code in the URL during single-page navigation. 0.1.1 kept the first meeting's id after navigating.
- Timestamps are stored as epoch milliseconds. They used to be a locale string without a date.
- Exports work fully offline (the Google Fonts request is gone), show the real meeting date and participant names, and group entries by speaker turn.
- Exported HTML uses `dir="auto"` so right-to-left text displays correctly.
- Storage is one key per meeting plus an index (schema 3). The migration is resumable and keeps a backup of what it touched for 30 days. Data from 0.1.x is covered.
- Transcripts are now v2 (adds `status`, `endReason` and gaps). Old v1 records are read as v2 and are not rewritten.
- `src/core/` holds the pure logic (tab state machine, popup state, protocol, settings schema, migrations, export model) and may not use browser APIs. A test enforces this.
- Features are descriptors with isolated failures. The Words row now comes from the word-count feature instead of the exporter.
- Exporters take a model (`contract: 2`). The old transcript-based interface still works (`contract: 1`).
- Badge text is plain ASCII: REC, II, GO, CC, !, OK, UPD.
- `web_accessible_resources` added for the module loader, limited to `meet.google.com`. Permissions are unchanged (`storage` only).
- The popup reads the registry from `storage.session` instead of polling tabs.

### Fixed

- Words spoken while paused could overwrite the entry written just before the pause.

### Removed

- `addTranscript()`, which was dead code and a duplicate of `saveTranscript`.

## [0.1.1] - 2026-07-18

### Fixed

- Transcribed meetings not showing properly for downloading (2026-06-23).

### Changed

- Improved history rendering and minor UI improvements (2026-07-18).

## [0.1.0] - 2026-06-14

### Added

- Initial Chrome Web Store submission: capture Google Meet captions, save locally in Chrome storage, export as `.html`.
