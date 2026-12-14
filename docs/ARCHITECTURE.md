# Architecture

VoiceKeep has no framework and no build step. What is in the folder is what Chrome runs.

## Layers

```
src/
  core/        pure logic: state machine, UI state, protocol, settings schema, migrations, export model
  shared/      browser glue used by every context: storage, messages, settings facade, repository
  content/     runs inside the Meet tab: session shell, Meet adapter, merge strategy, store, autosaver
  background/  service worker: tab registry, badge, lifecycle
  features/    optional behavior that plugs in through descriptors
  export/      exporters and the manager that runs them
  popup/       toolbar popup
  options/     settings page, generated from the schema
```

**Dependency rule.** `core/` imports nothing outside `core/` and uses no `chrome.*`, DOM, timers, clock or randomness. Time and ids arrive as event fields. `tests/core/purity.test.js` enforces this. Everything else may import from `core/`; `core/` never imports back.

## Module ownership

| Thing | Owner |
|---|---|
| What the tab is doing (page, captions, recorder, gaps, save health) | `core/tab-machine.js`, run by `content/session.js` |
| What the popup shows | `core/ui-state.js` (derived on every render, never stored) |
| Words in the UI | `core/copy.js` |
| All Meet DOM knowledge | `content/platforms/meet/` (selectors only in `selectors.js`) |
| How captions become entries | `content/transcript/merge-strategy.js` |
| The list of live tabs | `background/registry.js` (only writer of `vk:live`) |
| Settings definitions | `core/settings-schema.js` |
| Saved meetings | `shared/meeting-repository.js` |

## Data flow in a meeting tab

```
Meet DOM ──► caption observer + parser ──► merge strategy ──► transcript store ──► autosaver ──► chrome.storage.local
   │                                                                  │
   └─► adapter.detect() every second ──► tab machine ◄── popup commands
                                              │
                                              └─► effects (start/stop capture, flush, seal, new session, hints)
                                              └─► snapshot ──► port "vk-tab" ──► worker registry ──► storage.session "vk:live" ──► popup
```

1. The observer reads the caption area and hands blocks to the merge strategy. It only ingests them while the machine says capture is on.
2. Once a second the session calls `adapter.detect()` and feeds the result to the machine as an `OBSERVED` event, followed by `TICK`. The machine returns effects and `session.js` executes them. The session never decides anything itself.
3. Snapshots go to the worker over a long-lived port. Counter-only changes are throttled to one per second.
4. The worker mirrors all snapshots into `chrome.storage.session` (`vk:live`). The popup reads that key and subscribes to changes. It never polls tabs.

State details: [STATE-MACHINE.md](STATE-MACHINE.md). Messages: `core/protocol.js`.

## Messages

Envelope: `{ v: 1, type, id, payload, sentAt }`.

Responses: `{ v, id, ok: true, data }` or `{ v, id, ok: false, error: { code, message, retryable } }`.

Error codes: `no-receiver`, `no-session`, `timeout`, `unsupported-version`, `invalid-payload`, `stale-context`, `storage-full`, `not-allowed`, `unknown-type`, `internal`.

State-changing commands are de-duplicated by `id` for 30 seconds, so the popup can safely retry after a timeout. Within a protocol version, fields are only added, never removed.

## Storage (schema 3)

| Key | Area | Content |
|---|---|---|
| `vk:settings` | local | sparse overrides, plus `_v` |
| `vk:index` | local | one summary per meeting (status, end reason, exported/acknowledged time, bytes) |
| `vk:meeting:<id>` | local | the transcript (v2; v1 records are read as v2 and not rewritten) |
| `vk:schema` | local | number of the last migration step that finished |
| `vk:onboarding` | local | first-run completion and dismissed banners |
| `vk:known-tabs` | local | tab id to record id, so a closed tab can still be marked complete after a worker restart |
| `vk:backup:<n>` | local | copy of what a migration touched, kept 30 days |
| `vk:live` | session | registry mirror, written by the worker only |
| `vk:pref:<platform>:<code>` | session | "stay paused after reload", 6 hour limit |

Index changes run under a Web Lock (`vk:index`), so two tabs and the worker cannot overwrite each other. Retention keeps the newest `maxMeetings` and never prunes the newest meeting or one that is live.

Migrations are pure steps in `core/migrations/`. `shared/migrate.js` applies them one at a time and records progress after each, so an interrupted run resumes at the right step. `tests/core/migrations.test.js` runs real 0.1.x fixtures through them twice.

## Exporters

Exporters take a model (`contract: 2`). The older transcript-based interface (`contract: 1`) still works. Export header text (title, subtitle, brand, footer, accent color) comes from settings and supports `{token}` placeholders; see [CUSTOMIZING-THE-EXPORT.md](CUSTOMIZING-THE-EXPORT.md).

## Features

Optional behavior lives in `features/`, each as a descriptor with its own hooks (for example `onExport`). A failure in one feature is isolated and does not stop capture or export. The Words row in the HTML export comes from `features/word-count/`.

## Languages

All user-visible text is in `src/locales/<code>.js` (one file per language, `en.js` is the master). Code asks for text
with `t("key", { values })` from `src/shared/i18n.js`. The helper that does the work (placeholders, plurals,
falling back to English, picking the language) is `src/core/i18n.js` and is pure. The language comes from the setting
`appearance.language` ("auto" follows the browser). Every context calls `setLanguage()` once: popup, options, service
worker (toolbar tooltip), content script (hints). The downloaded HTML document is rendered in the popup context, so the
words it needs are written into the file at export time. See [ADDING-A-LANGUAGE.md](ADDING-A-LANGUAGE.md).

## Permissions

Only `storage`. No host permissions: the content script is declared for `meet.google.com`, and the popup does not need tab URLs. Details, and what each future feature would need: [PERMISSIONS.md](PERMISSIONS.md).

## Content script loading

Content scripts are classic scripts, so `content/loader.js` dynamic-imports `content/index.js`. That requires `web_accessible_resources` for `src/content`, `src/shared`, `src/core` and `src/features`, limited to Meet.

## When Meet changes

All Meet-specific DOM knowledge sits in `content/platforms/meet/selectors.js`. If capture, speaker names or pictures stop working, the fix is almost always a selector. See [FIXING-SELECTORS.md](FIXING-SELECTORS.md).

## Tests

- `npm test`: unit tests (state machine with random sequences, UI state, settings, protocol, migrations, merge strategy, export, adapter conformance, and a scan that keeps `core/` pure).
- `node tests/e2e/run.mjs`: real Chromium with the extension loaded and a stand-in Meet page. It patches only the page-state selectors, in a temporary copy.
- `tests/manual/REAL-MEET-CHECKLIST.md`: what to check by hand against real Meet before a release.
