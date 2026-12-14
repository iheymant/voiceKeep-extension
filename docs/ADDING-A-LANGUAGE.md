# Languages

All the words the user sees live in one folder: `src/locales/`. One file per language. `en.js` is the master.

```
src/locales/
  index.js     the list of languages
  en.js        English (master)
  de.js hi.js ja.js ko.js es.js fr.js pt-BR.js zh-CN.js ru.js
_locales/      only the extension name and description (see below)
```

## Change a word

Open `src/locales/en.js` (or any other language file), find the text, change it, save. Nothing else needs touching.
Keys (the part before the `:`) never change, only the text after it.

```js
"btn.download": "Download transcript",   // <- change this text
```

Some texts contain `{placeholders}` such as `{count}` or `{code}`. The code fills those in. Keep them, you may move them.

Texts that depend on a number have a singular and a plural form:

```js
"card.messages.one": "{count} message",
"card.messages.other": "{count} messages",
```

Languages need different forms: English has `one` and `other`, Russian has `one`, `few`, `many` and `other`, Japanese
has only `other`. `npm test` tells you which forms your language needs.

## Add a language

1. Copy `src/locales/en.js` to `src/locales/<code>.js`. The code is a language code: `it`, `tr`, `pt-BR`, `zh-CN` ...
2. Change the `meta` block at the top and translate every text.
   - `name`: the language written in itself ("Italiano"). It is shown in the language picker.
   - `locale`: used for plural rules, dates and numbers.
   - `dir`: `"ltr"`, or `"rtl"` for Arabic and Hebrew.
   - Optional `timeLocale`, `dateLocale`, `hour12` if the language's own default is not what you want.
3. Open `src/locales/index.js`, add one `import` line and one line in `LOCALES`.
4. Run `npm test`. The test checks that no key is missing or extra, that the plural forms the language needs are there,
   and that every `{placeholder}` survived.
5. Optional: add the extension name and description for the extensions page in `_locales/<code>/messages.json`
   (use `pt_BR` / `zh_CN` with an underscore for the folder name). Copy `_locales/en/messages.json`. The name may be at
   most 75 characters and the description at most 132. If you skip this, Chrome shows the English name.

The language picker in Settings (Appearance > Language) is built from `index.js`, so a new language shows up by itself.
"Automatic" follows the browser's language, and a close match is used when there is no exact one (`pt-PT` finds
`pt-BR`). When a text is missing in a language, the English text is shown instead. The key itself is shown only if
English has no such text either.

## Add or change a text in the code

- Popup, options, export, hints: call `t("some.key")` (from `src/shared/i18n.js`). With values:
  `t("toast.deleteFailed", { reason })`. With a number: `t("card.messages", { count })`.
- Add the key to `en.js` first. The tests fail if the code asks for a key that English does not have.
- Then add it to every other language (or the tests fail, which is the reminder). While you are still working you can
  copy the English text into the other files and translate it later.
- Static HTML (`popup.html`, `options.html`) uses `data-i18n="key"`; for attributes
  `data-i18n-attr="aria-label:key;title:key"`.
- `src/core/` must stay free of the browser, so code in there receives `t` as an argument instead of importing it
  (see `core/copy.js`).
- A new setting needs `settings.<key>.label` (and `.help`, and `.option.<value>` for a choice) in `en.js`. The label in
  `settings-schema.js` is only the fallback.

## What is not translated

- "VoiceKeep", "Google Meet", "CC" (the name of Meet's button).
- The toolbar badge letters (`REC`, `II`, `CC` ...): they must fit in four characters.
- File names: they use English letters and digits on every system.
- Diagnostics (Copy diagnostics) and console messages: they are for whoever fixes a problem, not for users.
- The names of the three technical choices for "Revised captions" (`overwrite`, `append-delta`).
- What people say: the transcript is whatever language Meet's captions are in.

## Right-to-left languages

`dir: "rtl"` is passed to the popup, the settings page, the downloaded document and the hints inside Meet. The layout
has not been checked with a right-to-left language yet. Expect to fix some spacing and alignment in the CSS (use
logical properties such as `margin-inline-start`).
