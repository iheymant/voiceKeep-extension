# Features

Optional behaviour that plugs in without touching core files. Full walkthrough: `docs/ADDING-A-FEATURE.md`.

## Contributing

On v0.x.x, no new features related to AI or sending data to a server will be accepted.

## Layout

- `index.js` lists the features (`FEATURES`) and runs their hooks safely.
- `settings.js` turns each descriptor into settings (an on/off switch plus its own), so the options page needs no edit.
- `worker-registry.js` is where a feature registers service-worker handlers.
- `word-count/` is the working example.
- `_template/` is a blank copy.

A feature that throws is logged and skipped. After three failures it is switched off until the page reloads.

## How an AI summary would fit in

Not implemented. This is only a sketch of where the pieces would go.

- API key: a setting with `type: "secret"` in the feature's `settings`. It stays in `chrome.storage.local` and never goes into `transcript.meta` or an exported file.
- The call: made in the service worker, through a handler in `worker-registry.js` (`"ai-summary/summarize"`), not in the content script. The popup or export page sends `feature/request`.
- Result: the worker loads the transcript with `getMeeting(id)`, calls the API, and stores the text in `transcript.meta.summary`. The export hook adds it with `model.addSection(...)`.
- Permissions: the provider's host in `host_permissions`, nothing broader (see `docs/PERMISSIONS.md`, tier B).
- Default: off, because it sends transcript text off the device.
