function tryEach(root, list, query, logger) {
  for (const selector of list) {
    try {
      const result = query(root, selector);
      if (result && (result.length === undefined || result.length > 0))
        return result;
    } catch (err) {
      // An invalid selector in the list must not break the others.
      logger?.warn(
        `invalid selector ${JSON.stringify(selector)}:`,
        err.message,
      );
    }
  }
  return null;
}

export const queryFirst = (root, list, logger) =>
  tryEach(root, list, (r, s) => r.querySelector(s), logger);

export const queryAll = (root, list, logger) =>
  tryEach(root, list, (r, s) => [...r.querySelectorAll(s)], logger) ?? [];

export const describeSelectors = (list) =>
  list.map((s) => JSON.stringify(s)).join(", ");

export const textOf = (el) =>
  el ? (el.innerText ?? el.textContent ?? "") : "";

export function isHidden(el) {
  const view = el.ownerDocument?.defaultView;
  return view ? view.getComputedStyle(el).display === "none" : false;
}

export function createRateLimitedWarn(logger, intervalMs = 60_000) {
  const last = new Map();
  return (key, ...message) => {
    const now = Date.now();
    if (now - (last.get(key) ?? -Infinity) < intervalMs) return;
    last.set(key, now);
    logger.warn(...message);
  };
}
