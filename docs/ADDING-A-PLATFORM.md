# Adding a platform

All platform knowledge lives in `src/content/platforms/<id>/`. Nothing else may contain a selector, URL pattern or
class name.

1. Create `platforms/<id>/` with `selectors.js`, an observer and parser if the captions need different handling, and
   `adapter.js`.
2. The adapter implements the interface documented in `platforms/registry.js`:
   `id`, `frames`, `captionKind`, `matches(location)`, `getMeetingCode(location)`,
   `detect(doc, location)`, `selfTest(doc)`, `createCaptionSource(options)`.
   - `detect` is synchronous, never throws, and returns facts only: `page` (home, lobby, in-call, ended),
     `confidence`, `captions`, `container`. It does not decide when captions count as lost; the tab machine does.
   - `getMeetingCode` returns `null` for pages that are not a meeting. Do not fall back to "last path segment".
3. Add one line to `ADAPTERS` in `platforms/registry.js`.
4. Add display data to `src/shared/platforms.js` (label, `homeUrl`, and `icon`, the slot for the history card icon).
5. Add the match pattern to `manifest.json` (`content_scripts` and `web_accessible_resources`).
6. Add the adapter to `tests/adapter-conformance.test.js`. The same checks run for every platform.
7. If its captions behave differently, set `captionKind` and extend the merge strategy rather than special-casing
   the session.

Also see FIXING-SELECTORS.md for how to find selectors on a live page.
