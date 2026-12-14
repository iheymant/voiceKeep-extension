import en from "./en.js";
import de from "./de.js";
import hi from "./hi.js";
import ja from "./ja.js";
import ko from "./ko.js";
import es from "./es.js";
import fr from "./fr.js";
import ptBR from "./pt-BR.js";
import zhCN from "./zh-CN.js";
import ru from "./ru.js";

export const LOCALES = {
  en,
  de,
  hi,
  ja,
  ko,
  es,
  fr,
  "pt-BR": ptBR,
  "zh-CN": zhCN,
  ru,
};

export const LANGUAGE_CODES = Object.keys(LOCALES);
