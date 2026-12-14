# Permissions

## Shipped

Tier A: `storage` only. The content script is declared for `https://meet.google.com/*`; there are no
`host_permissions`. Tab ids and `chrome.tabs.update/reload` work without the `tabs` permission; the popup never reads
tab URLs because the content scripts report themselves.

## Not shipped

Each of these would be a separate decision, with a warning in the Chrome Web Store listing:

| Tier | Permission | Needed for | Cost |
|---|---|---|---|
| B | `host_permissions` for an AI provider | summaries sent to an API | users see "read data on <site>"; transcripts leave the device |
| C | `tabs` | showing the tab title or URL in the popup | wider "browsing history" warning |
| D | `downloads` | saving without the browser's dialog | extra warning; not needed today because the popup creates the file itself |

## Rule

Ask for a permission only when a feature needs it, and make the feature opt-in.
