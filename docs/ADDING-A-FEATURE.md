# Adding a feature

Features are optional behaviour that plugs in without editing core files. `features/word-count/` is the working example;
`features/_template/` is a blank copy.

## Steps

1. Copy `_template` to `features/<id>/` and fill in the descriptor:

```js
export const myFeature = {
  id: "my-feature",              // also the settings namespace: features.my-feature.*
  label: "My feature",
  description: "One sentence for the options page.",
  enabledByDefault: false,
  contexts: ["content", "export"], // where it runs: content, popup, export
  settings: [],                    // extra SettingDefs, keys relative to features.<id>
  requires: [],
  hooks: { onTranscriptUpdate(transcript, ctx) {}, onExport(model, ctx) {} },
  popup: { slots: { "live-stat": (snapshot) => ({ label: "x", value: "1" }) } },
};
```

2. Import it and add it to `FEATURES` in `features/index.js`.

The on/off switch and any settings show up on the options page by themselves.

## Hooks

`onMeetingStart`, `onEntry`, `onTranscriptUpdate`, `onMeetingEnd` (content), `onExport(model, ctx)` (export: add
meta rows, sections or document actions with `model.addMetaRow`, `addSection`, `addDocAction`).

## Failures

A hook that throws is logged and skipped. After three failures in one page session the feature is
switched off until reload. A feature can never stop capture or an export.

## Service worker code

Code that needs the service worker (network access, for example) registers handlers in `features/worker-registry.js`
as `"<id>/<action>": async (payload, sender) => data`. They are imported statically because workers cannot import
dynamically. Anything that sends transcripts off the device must be opt-in and is a permission decision (PERMISSIONS.md).
