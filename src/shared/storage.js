const AREAS = {
  local: () => chrome.storage.local,
  session: () => chrome.storage.session,
};

function wrap(action, err) {
  const wrapped = new Error(`storage.${action} failed: ${err?.message ?? err}`);
  wrapped.cause = err;
  return wrapped;
}

export async function get(key, fallback = undefined, area = "local") {
  try {
    const result = await AREAS[area]().get(key);
    return result[key] ?? fallback;
  } catch (err) {
    throw wrap(`get(${key})`, err);
  }
}

export async function getAll(area = "local") {
  try {
    return await AREAS[area]().get(null);
  } catch (err) {
    throw wrap("getAll", err);
  }
}

export const set = (key, value, area = "local") =>
  setMany({ [key]: value }, area);

export async function setMany(entries, area = "local") {
  try {
    await AREAS[area]().set(entries);
  } catch (err) {
    throw wrap(`set(${Object.keys(entries).join(",")})`, err);
  }
}

export async function remove(keys, area = "local") {
  try {
    await AREAS[area]().remove(keys);
  } catch (err) {
    throw wrap(`remove(${[].concat(keys).join(",")})`, err);
  }
}

export async function bytesInUse() {
  try {
    return {
      used: await chrome.storage.local.getBytesInUse(null),
      quota: chrome.storage.local.QUOTA_BYTES,
    };
  } catch (err) {
    throw wrap("getBytesInUse", err);
  }
}

export function onChanged(cb, areas = ["local"]) {
  const listener = (changes, areaName) => {
    if (areas.includes(areaName)) cb(changes, areaName);
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}

export function allowContentAccessToSession() {
  return chrome.storage.session.setAccessLevel({
    accessLevel: "TRUSTED_AND_UNTRUSTED_CONTEXTS",
  });
}

export function isContextInvalidated() {
  try {
    return !chrome.runtime?.id;
  } catch {
    return true;
  }
}

export function isQuotaError(err) {
  const text = `${err?.message ?? ""} ${err?.cause?.message ?? ""}`;
  return /QUOTA_BYTES|quota/i.test(text);
}

// Web Lock when available (shared across tabs and the worker); in-process queue otherwise.
let queue = Promise.resolve();
export function withLock(name, task) {
  if (typeof navigator !== "undefined" && navigator.locks?.request) {
    return navigator.locks.request(name, task);
  }
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}
