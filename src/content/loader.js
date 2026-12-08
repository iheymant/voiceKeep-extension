// Content scripts can't use import, so this classic script just dynamic-imports the real entry.
(async () => {
  // Guard against double injection. Keyed by extension id and version: after the extension is
  // updated or reloaded, the orphaned old copy never blocks the new one.
  let key;
  try {
    key = `__voicekeepLoaded:${chrome.runtime.id}:${chrome.runtime.getManifest().version}`;
  } catch {
    return;
  }
  if (window[key]) return;
  window[key] = true;
  try {
    await import(chrome.runtime.getURL("src/content/index.js"));
  } catch (err) {
    window[key] = false;
    console.error("[VoiceKeep] failed to load content script:", err);
  }
})();
