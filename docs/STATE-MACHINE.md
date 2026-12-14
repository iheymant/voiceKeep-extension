# State machine

The tab machine (`src/core/tab-machine.js`) is `reduce(state, event) → { state, effects }`. It is pure: time comes from
`event.at`, and the content script executes the effects. `tests/core/tab-machine.test.js` covers each row below.

## State

| Field | Values | Meaning |
|---|---|---|
| `page` | unknown, home, lobby, in-call, ended | what the adapter sees |
| `captionsRaw` | unknown, on, off, unreadable | last reading, before grace periods |
| `captions` | unknown, on, off, unreadable | `captionsRaw` after grace periods |
| `recorder` | ready, capturing, paused | the user's intent |
| `gaps` | `[{ from, to?, reason }]` | reasons: paused, captions-off, unreadable, rejoin |
| `saveHealth` | ok, retrying, failing, quota | |

Capture is derived, never stored: `page === "in-call" && captions === "on" && recorder === "capturing"`.

## Transitions

| # | When | Result | Effects |
|---|---|---|---|
| 1 | first in-call reading | page in-call | NEW_SESSION |
| 2 | captions readable, recorder ready, autoStart on, not user-paused | recorder capturing | START_CAPTURE, hint cleared |
| 3 | captions off or unknown for `captionsOffGraceMs` | captions off, gap *captions-off* opens | FLUSH, STOP_CAPTURE |
| 4 | container present but parser failing for `unreadableAfterMs` | captions unreadable, gap *unreadable* | FLUSH, STOP_CAPTURE |
| 5 | captions readable again | captions on, gaps close | START_CAPTURE if capturing |
| 6 | user pause | recorder paused, gap *paused* | FLUSH, SEAL_STRATEGY, STOP_CAPTURE, PERSIST_PREF |
| 7 | user resume | recorder capturing, gap closes | ARM_IGNORE_UNTIL_CHANGE, PERSIST_PREF, START_CAPTURE |
| 8 | user start (recorder ready) | recorder capturing | START_CAPTURE if captions on |
| 9 | call ends (ended/home/lobby signal, or navigation) | page ended, gap *rejoin* opens | FLUSH, STOP_CAPTURE, END_SESSION, RUN_HOOK onMeetingEnd |
| 10 | in-call again within `rejoinMergeMs` | same session, rejoin gap closes | none |
| 11 | in-call again after that | new session, fresh state | NEW_SESSION |
| 12 | end and save | paused, record complete | FLUSH, SEAL, STOP, MARK_COMPLETE, PERSIST_PREF |
| 13 | clear | new record id, counters reset | RESET_STORE (old record kept for undo) |
| 14 | undo clear | old record id back | RESTORE_STORE |
| 15 | save result | save health updates; context invalidated means stale (orphaned) | SHOW_HINT stale |
| 16 | storage wiped from outside | new record, `wipedAt` set | RESET_STORE (old not kept) |

## Notes

Why a short blink of captions is not a gap: row 3 waits for the grace period, and only a loss that lasts is recorded.
Why pause seals the merge strategy: without it a caption block that keeps growing while paused overwrote the entry
written before the pause (a 0.2.0 bug; see `tests/merge-strategy.test.js`).

## Popup states

`core/ui-state.js` maps a snapshot to one of ten states: NO_MEETING_TAB, MEET_TAB_ELSEWHERE, ON_MEET_IDLE,
CAPTIONS_OFF, READY, CAPTURING, PAUSED, CAPTURE_BROKEN, MEETING_ENDED, NEEDS_RELOAD. Each has exactly one primary
action (`core/states.js`), copy (`core/copy.js`) and a view (`popup/views/`). A test fails if a state lacks any of them.
