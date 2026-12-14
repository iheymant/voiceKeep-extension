import { LOCALES } from "../locales/index.js";
import { createTranslator, pickLanguage } from "../core/i18n.js";

const build = (lang) => createTranslator({ locales: LOCALES, lang });
let current = build("en");

function browserLanguages() {
  const out = [];
  try {
    const ui = globalThis.chrome?.i18n?.getUILanguage?.();
    if (ui) out.push(ui);
  } catch {
    // not available in this context
  }
  try {
    out.push(...(globalThis.navigator?.languages ?? []));
  } catch {
    // ignore
  }
  return out;
}

/** setting: "auto" (follow the browser) or a code from src/locales/. Returns the language in use. */
export function setLanguage(setting = "auto") {
  const lang = pickLanguage(setting, Object.keys(LOCALES), browserLanguages());
  if (lang !== current.lang) current = build(lang);
  return current.lang;
}

export const t = (key, params) => current.t(key, params);
/** Text for key, or `fallback` when no language has it. */
export const tOr = (key, fallback, params) =>
  current.has(key) ? current.t(key, params) : fallback;
export const hasText = (key) => current.has(key);
export const textForms = (key) => current.forms(key);
export const currentLanguage = () => current.lang;
export const currentMeta = () => current.meta;
export const currentDir = () => current.dir;

export function translatePage(root = document) {
  const html = root.documentElement ?? root.ownerDocument?.documentElement;
  if (html) {
    html.lang = current.lang;
    html.dir = current.dir;
  }
  for (const el of root.querySelectorAll("[data-i18n]"))
    el.textContent = t(el.dataset.i18n);
  for (const el of root.querySelectorAll("[data-i18n-attr]"))
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    }
}

export const languageList = () =>
  Object.entries(LOCALES).map(([code, l]) => ({ code, name: l.meta.name }));
