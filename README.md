# VoiceKeep

Save every word from your Google Meet calls as a clean transcript. Free, no account, and nothing leaves your browser.

![VoiceKeep](docs/images/promo/screenshots/marquee-1400x560.png)

I got tired of taking notes during calls and missing half of what was said. VoiceKeep reads the live captions Google Meet already shows on your screen, keeps them with speaker names and times, and gives you a document when the call ends. It doesn't record audio or video, and it never touches a server.

[Get it](https://0xhemant.com/builds/voicekeep/) · [Install from source](#installation) · [How it works](#how-it-works) · [Contributing](#contributing)

---

## Features

![The exported transcript](docs/images/promo/screenshots/screenshot-1-transcript.png)

When the meeting ends you download one file. It has the title, date, duration, who was in the call, message and word counts, and the full conversation. It opens in any browser, works offline and prints properly.

- Speaker names and timestamps on every message.
- Revised captions are handled. Meet keeps correcting the newest words, so VoiceKeep waits for them to settle and updates the message instead of saving duplicates.
- Gaps are marked. Pauses, captions turned off and rejoining a call show up in the transcript instead of being skipped.
- Rejoin within 5 minutes and it continues the same transcript.
- Light and dark mode, following your system.
- The header and footer are customizable. Title, subtitle, brand name, footer text and accent colour are all settings.

## Usage

![Turn on captions](docs/images/promo/screenshots/screenshot-2-starts-by-itself.png)

1. Join a Google Meet call.
2. Turn on captions (the **CC** button in Meet).
3. That's it. Capture starts by itself and the toolbar badge shows `REC`.

Click the VoiceKeep icon any time to see what's happening: messages, speakers, elapsed time, word count and the latest caption. From there you can:

| Button | What it does |
|---|---|
| **Pause / Resume** | Stop and start capturing. A paused tab stays paused after a reload. |
| **End and save** | Finish the meeting early. |
| **Clear** | Start over. You get 8 seconds to **Undo**. |
| **Download transcript** | Shown when the meeting ends. |

Every earlier meeting is under **Saved meetings** in the popup. Pick a format and download it whenever you like. The latest 25 meetings are kept by default (you can change that in Settings).

## Search and filter

![Search the transcript](docs/images/promo/screenshots/screenshot-3-search.png)

The downloaded HTML document has a search box, a timestamps toggle, and a participant strip. Click a name to see only what that person said. Matches are highlighted.

## Download, print, save as PDF

![Download and PDF](docs/images/promo/screenshots/screenshot-4-download.png)

| Format | Notes |
|---|---|
| **HTML** | One self-contained file. No internet, no external fonts. Print-ready. |
| **Plain text** | Same title and content, no styling. |
| **Copy to clipboard** | Paste it straight into your notes. |
| **PDF** | Use **Print / Save as PDF** in the HTML document. The scrolling panel expands into normal pages. |

The file name follows a pattern you can change in Settings (default `VoiceKeep_{code}_{date}_{time}_{id}`). Tokens: `{code}` `{date}` `{time}` `{id}` `{platform}`.

## Privacy

![Stays on your device](docs/images/promo/screenshots/screenshot-5-private.png)

- Transcripts and settings live in `chrome.storage.local`, on your device only.
- The extension makes no network requests while capturing, saving or exporting. The one link in an exported document ("Get your own free transcripts") only opens when you click it.
- It runs only on `meet.google.com`.
- **Settings → Your data** shows how much space is used. You can download everything as JSON, or delete everything in one click.

| Permission | Why |
|---|---|
| `storage` | Save transcripts and settings in your browser. |
| Access to `meet.google.com` | Read the caption area on Meet pages. |

Not requested on purpose: `tabs`, `activeTab`, `downloads`, `unlimitedStorage`. Details in [docs/PERMISSIONS.md](docs/PERMISSIONS.md).

Without `unlimitedStorage`, Chrome gives an extension about 10 MB. That's a lot of text, but if it fills up you can turn on *When storage is full, delete the oldest meeting* in Settings.

---

## Installation

Plain HTML, CSS and JavaScript. No build step, no dependencies.

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the folder that contains `manifest.json`.
4. Pin VoiceKeep to the toolbar.

Needs Chrome 116 or newer.

> After updating the extension, reload any open Meet tab. An open tab keeps running the old version until you do.

## Configuration

Open **Settings** from the popup. Basic options are shown by default, advanced ones are collapsed. Highlights:

| Group | Examples |
|---|---|
| Capture | Auto-start, rejoin merge window, save speakers' profile pictures |
| Saving | Meetings to keep, delete after N days, delete oldest when full |
| Export | Default format, timestamps, file name pattern, title / subtitle / brand / footer / accent colour |
| Appearance | Language, system / light / dark theme |

Settings can be imported and exported as JSON, and reset to defaults.

## Languages

VoiceKeep speaks English, Deutsch, हिन्दी, 日本語, 한국어, Español, Français, Português (Brasil), 简体中文 and Русский.
**Settings → Appearance → Language** is on *Automatic* by default and follows your browser.

Every word the user sees is in `src/locales/`, one file per language. To fix a word or add a language, see
[docs/ADDING-A-LANGUAGE.md](docs/ADDING-A-LANGUAGE.md). The translations were machine-assisted and not yet reviewed by
native speakers, so corrections are welcome.

## How it works

```
Meet page → observer → parser → merge rules → transcript → saved
(captions)  (watches)  (reads)  (update or    (in memory)  (browser
                                 append?)                    storage)
```

A pure state machine decides what the popup shows: not in a meeting, captions off, capturing, paused, can't read captions, meeting ended, or reload needed.

Exporting goes: saved transcript → normalized → export model → feature hooks → exporter → file name template.

Full write-up, data format and diagrams are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Project structure

| Path | What's in it |
|---|---|
| `manifest.json` | Extension definition and permissions |
| `src/core/` | Pure logic. No browser APIs. State machine, settings schema, migrations |
| `src/content/` | Runs inside the Meet page: captions, merge rules, autosave |
| `src/content/platforms/meet/` | Everything specific to Meet, including `selectors.js` |
| `src/background/` | Service worker: tab registry, badge, install and update |
| `src/popup/` | Toolbar popup |
| `src/options/` | Settings page, generated from the schema |
| `src/export/` | Exporters and the document template |
| `src/features/` | Optional add-ons (example: word count) |
| `src/locales/` | All text the user sees, one file per language |
| `src/shared/` | Storage, settings, messages, logging, utilities |
| `docs/` | Architecture and how-to guides |
| `tests/` | Unit and browser tests |

## Contributing

```bash
npm test                    # unit tests, no browser needed
node tests/e2e/run.mjs      # loads the extension in Chromium (needs Playwright)
```

The browser test drives a fake Meet page. It checks VoiceKeep's own logic, not whether real Meet still matches the selectors. For that there's a hand checklist: [tests/manual/REAL-MEET-CHECKLIST.md](tests/manual/REAL-MEET-CHECKLIST.md).

Guides for the common changes:

- [Add a setting](docs/ADDING-A-SETTING.md): one line in `src/core/settings-schema.js`
- [Add an export format](docs/ADDING-AN-EXPORT-FORMAT.md): one file plus one line
- [Add a feature](docs/ADDING-A-FEATURE.md)
- [Add a meeting platform](docs/ADDING-A-PLATFORM.md)
- [Customize the exported document](docs/CUSTOMIZING-THE-EXPORT.md)
- [Fix Meet selectors](docs/FIXING-SELECTORS.md)
- [State machine](docs/STATE-MACHINE.md)

## Troubleshooting

**The popup says "Can't read captions".**
The caption area is on screen but VoiceKeep can't read it. Google probably changed Meet's page. Press **Copy diagnostics** in the popup (counts only, no caption text). All Meet-specific selectors are in `src/content/platforms/meet/selectors.js`. Add the new selector at the top of its list and keep the old ones below. Step by step: [docs/FIXING-SELECTORS.md](docs/FIXING-SELECTORS.md).

**Nothing was saved after an update.**
Reload the Meet tab.

**People show initials, not photos.**
Profile pictures need the `avatar` selector filled in. Until then every speaker gets initials on a coloured circle. Same guide as above.

**Debug logging.**
In the service worker console (`chrome://extensions` → VoiceKeep → *service worker*):

```js
chrome.storage.local.set({ "vk:settings": { debug: true } })
```

Reload the Meet tab and filter the console for `VoiceKeep`.

## Limitations

- Google Meet only, for now.
- Depends on Meet's page structure, which Google can change without notice.
- Closing a tab can lose the last few seconds of captions that weren't saved yet.
- After Clear or Resume, a caption still on screen is ignored until its text changes.
- Captions are only as good as Meet's own speech recognition.

## Roadmap

- Markdown export
- Transcript summary (design notes in `src/features/README.md`)
- Other meeting platforms

## Changelog

[CHANGELOG.md](CHANGELOG.md)

## Author

Made by [0xhemant](https://0xhemant.com).
