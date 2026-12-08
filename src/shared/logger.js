import { LOG_PREFIX } from "./constants.js";
import { getSettings, onSettingsChanged } from "./settings.js";

let debugEnabled = false;

export const setDebug = (value) => {
  debugEnabled = Boolean(value);
};

export async function initLogger() {
  setDebug((await getSettings()).debug);
  onSettingsChanged((s) => setDebug(s.debug));
}

export function createLogger(scope) {
  const prefix = scope ? `${LOG_PREFIX}[${scope}]` : LOG_PREFIX;
  return {
    debug: (...args) => debugEnabled && console.log(prefix, ...args),
    info: (...args) => debugEnabled && console.log(prefix, ...args),
    warn: (...args) => console.warn(prefix, ...args),
    error: (...args) => console.error(prefix, ...args),
  };
}
