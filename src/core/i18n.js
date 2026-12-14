const PLACEHOLDER = /\{(\w+)\}/g;
const FORMS = ["zero", "one", "two", "few", "many", "other"];

export const interpolate = (text, params) =>
  params
    ? text.replace(PLACEHOLDER, (whole, name) =>
        name in params ? String(params[name]) : whole,
      )
    : text;

export function pickLanguage(
  requested,
  available,
  browser = [],
  fallback = "en",
) {
  const lower = new Map(available.map((code) => [code.toLowerCase(), code]));
  const find = (code) => {
    if (!code) return null;
    const wanted = String(code).toLowerCase().replace("_", "-");
    if (lower.has(wanted)) return lower.get(wanted);
    const base = wanted.split("-")[0];
    if (lower.has(base)) return lower.get(base);
    for (const [key, original] of lower)
      if (key.split("-")[0] === base) return original;
    return null;
  };
  if (requested && requested !== "auto") {
    const hit = find(requested);
    if (hit) return hit;
  }
  for (const code of browser) {
    const hit = find(code);
    if (hit) return hit;
  }
  return fallback;
}

export function createTranslator({ locales, lang, fallback = "en" }) {
  const chain = [lang, fallback].filter(
    (code, i, all) => code && locales[code] && all.indexOf(code) === i,
  );
  const tables = chain.map((code) => locales[code].strings);
  const meta = locales[chain[0]]?.meta ?? {};
  const code = chain[0] ?? fallback;

  let rules = null;
  try {
    rules = new Intl.PluralRules(meta.locale ?? code);
  } catch {
    rules = new Intl.PluralRules("en");
  }

  const find = (key) => {
    for (const table of tables) if (key in table) return table[key];
    return undefined;
  };

  function resolve(key, params) {
    if (params && typeof params.count === "number") {
      const form = rules.select(params.count);
      return find(`${key}.${form}`) ?? find(`${key}.other`) ?? find(key);
    }
    return find(key);
  }

  return {
    lang: code,
    meta,
    dir: meta.dir === "rtl" ? "rtl" : "ltr",
    has: (key) =>
      resolve(key, null) !== undefined ||
      FORMS.some((f) => find(`${key}.${f}`) !== undefined),
    t(key, params) {
      const text = resolve(key, params);
      return text === undefined ? key : interpolate(text, params);
    },
    forms(key) {
      const out = {};
      for (const form of FORMS) {
        const text = find(`${key}.${form}`);
        if (text !== undefined) out[form] = text;
      }
      return out;
    },
    pluralRule: (n) => rules.select(n),
  };
}
