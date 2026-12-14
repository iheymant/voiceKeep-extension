# Adding a setting

Two edits: the setting in `src/core/settings-schema.js`, and its words in `src/locales/en.js`.

In `src/core/settings-schema.js`:

```js
def("export.includeSpeakerCounts", "boolean", false, "Add speaker counts to the header", { since: "0.4.0" }),
```

The default, validation, runtime object (`settings.export.includeSpeakerCounts`) and the options form
field come from this line. The words shown on the settings page come from `src/locales/en.js`; add them there too
(the label in the schema is only a fallback):

```js
"settings.export.includeSpeakerCounts.label": "Add speaker counts to the header",
"settings.export.includeSpeakerCounts.help": "Optional help text under the field.",
```

Then add the same two keys to the other language files (copy the English until it is translated), or `npm test` fails.
A choice (`enum`) also needs `settings.<key>.option.<value>` for each option, and a `unit` needs `settings.unit.<unit>`.

Fields: `key` (dotted path), `type` (boolean, enum, int, number, string, secret), default, label, and optionally
`help`, `unit`, `level: "advanced"` (hidden until "Show advanced settings"), `validate` (`min`, `max`, `options`,
`maxLength`, `pattern`), `applies` (`live` | `next-session` | `reload`), `visibleWhen`, `since`.

Rules:
- Values are checked when read. A bad value falls back to the default and is logged once, so a hand-edited file
  cannot break the extension.
- Only values that differ from the default are stored. Changing a default later reaches users who never touched it.
- Unknown keys are kept, so downgrading does not lose data.
- A setting for a feature belongs in the feature's descriptor, not here (see ADDING-A-FEATURE.md).
- Renaming or changing the meaning of a key needs a migration step in `core/migrations/`.
- Use the setting where it matters: content code receives resolved settings; `applySettings` in `content/session.js`
  decides what to rebuild when one changes.
