# Fixing selectors when Google Meet changes

Symptom: the popup says **Can't read captions** while captions are visibly on, or the transcript has empty or
mixed-up entries. Only one file needs editing: `src/content/platforms/meet/selectors.js`.

The quickest first step: open the popup in that state and press **Copy diagnostics**. It copies the extension version,
the Meet UI language, the parser health, and how many elements each selector group matches right now. A group with
`0` is the one to fix. It contains counts only, no caption text and no names, so it is safe to paste into an issue.

## 1. Turn on debug logging

In the extension's service-worker console (`chrome://extensions` → VoiceKeep → "service worker"), run:

```js
chrome.storage.local.set({ "vk:settings": { debug: true } })
```

Reload the Meet tab, open DevTools (Console) and filter for `VoiceKeep`.

## 2. Read what the logger says

| Log line | Meaning | Fix |
|---|---|---|
| `caption container not found, tried: ...` | `captionContainer` matches nothing | step 3 |
| `speaker name not found in caption block, tried: ...` | `speaker` matches nothing inside a block | step 4 |
| `caption text not found in caption block, tried: ...` | `text` matches nothing inside a block | step 4 |
| `captions indicator not found` (debug) | diagnostics only; capture is not affected | optional |
| entries appear but are empty / speaker and text swapped | `block`, `speaker` or `text` select the wrong elements | step 4 |
| a "jump to latest" style entry is saved as a caption | `blockIgnoreMarker` is outdated | step 5 |

## 3. Find the caption container

1. In the meeting, turn captions on and make someone speak (or use your own mic).
2. Right-click a caption line → **Inspect**.
3. Walk up the tree until you reach the element whose **children are the individual caption blocks**
   (one child per speaker). That is the container.
4. Pick something stable on it: an `aria-label`, `role`, or `data-*` attribute. Avoid obfuscated class names
   like `.a4cQT`; they change.
5. Test it in the Console: `document.querySelector('YOUR SELECTOR')`. It must return that element.

## 4. Find block / speaker / text

With the container found:

- `block`: selects the caption blocks, relative to the container. `:scope > *` means "direct children".
  If Meet added a wrapper, use `:scope > div > *` or a more specific selector.
  Test: `document.querySelector('CONTAINER').querySelectorAll('BLOCK_SELECTOR')` → one element per speaker block.
- `speaker` / `text`: relative to one block. Test on a block `b`: `b.querySelector('SELECTOR').innerText`.
  The old versions used child position (`:scope > :nth-child(1)` and `:nth-child(2)`). A name or aria
  attribute is safer if one exists.

## 5. Add the fallback (do not delete the old selector)

Put the new selector **first**; leave the old ones below it:

```js
captionContainer: [
  '[role="region"][aria-label="Live captions"]', // added 2026-12-05 after Meet rename
  '[aria-label="Captions"]',                      // VERIFY: may be outdated // New: after new liveCaption update by GoogleMeet this old label "Captions" got removed , verified by me(0xhemant).
],
```

The first selector that matches wins, so both old and new Meet versions keep working. Remove a selector only when you
are sure no one still gets that Meet version.

## 6. Verify

1. `chrome://extensions` → reload VoiceKeep, then reload the Meet tab.
2. Console shows no `not found` warnings; the popup says **Capturing** and the **Entries** counter rises while someone talks.
3. Watch a sentence being revised: the entry count should not jump for each revision (a revision overwrites its entry).
4. Download a transcript and read it.

If the popup says Capturing but entries stay 0, `block`/`text` are wrong; the logger will name which one.

## Filling in the page-state groups

Four groups ship **empty** because nobody has inspected the live page for them yet: `inCall`, `lobby`, `ended`, and
(optionally) `captionsButtonOff`, plus `title` and `roster`. While they are empty the adapter reports a meeting URL as
"in a call, low confidence" and the extension relies on the caption area alone. Capture still works; what you lose is
cleaner handling of the lobby and of leaving a call (the popup cannot tell "left the call" from "captions off").

For each group, find one element that exists **only** in that situation:

| Group | Look for |
|---|---|
| `inCall` | the leave-call button or the call toolbar |
| `lobby` | the "Join now" / "Ask to join" button |
| `ended` | something on the post-call screen ("You left the meeting", "Rejoin") |
| `captionsButtonOff` | the CC button while captions are **off** (its label differs from the on state) |

Add them as fallback lists exactly like the other groups, test with `document.querySelector(...)`, then check the
diagnostics counts. Because elements can exist while hidden, prefer something that is removed from the page rather than
hidden. Then walk the checklist in `tests/manual/REAL-MEET-CHECKLIST.md`.

## Profile pictures (`avatar`)

Optional. `avatar` is an `<img>` **inside one caption block** (relative to the block, like `speaker` and `text`). Test on a
block `b`: `b.querySelector('SELECTOR')` should return the image. Diagnostics shows its count as `avatar`. While it is
empty, exports show initials. Some pictures are served so the browser refuses to read them into a canvas; those speakers
also fall back to initials, with a note in the console.

## Language note

The existing selectors use English `aria-label` values. If Meet is shown in another language the labels differ; add the
translated label as another fallback entry.
