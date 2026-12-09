const HOST_ID = "voicekeep-hint";

const TEXT = {
  "captions-off": "VoiceKeep: turn on captions (CC) to capture this meeting.",
  stale: "VoiceKeep was updated. Reload this tab to keep capturing.",
};

export function createHints({ storageKeyFor }) {
  let host = null;
  const dismissedKey = (kind) => `vk:hint-dismissed:${storageKeyFor()}:${kind}`;

  function remove() {
    host?.remove();
    host = null;
  }

  function show(kind) {
    if (kind === "clear") return remove();
    if (!TEXT[kind] || host) return;
    try {
      if (sessionStorage.getItem(dismissedKey(kind))) return;
    } catch {
      // sessionStorage can be blocked; show the hint anyway
    }
    host = document.createElement("div");
    host.id = HOST_ID;
    const root = host.attachShadow({ mode: "closed" });
    const box = document.createElement("div");
    box.setAttribute("role", "status");
    box.style.cssText =
      "position:fixed;left:16px;bottom:88px;z-index:2147483647;max-width:320px;padding:8px 12px;" +
      "font:13px/1.4 system-ui,sans-serif;color:#1a1a1a;background:#fff;border:1px solid #888;border-radius:6px;" +
      "display:flex;gap:12px;align-items:center";
    const text = document.createElement("span");
    text.textContent = TEXT[kind];
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Dismiss";
    close.style.cssText =
      "font:inherit;cursor:pointer;border:1px solid #888;border-radius:4px;background:#f6f6f4;padding:2px 8px";
    close.addEventListener("click", () => {
      try {
        sessionStorage.setItem(dismissedKey(kind), "1");
      } catch {
        // ignore
      }
      remove();
    });
    box.append(text, close);
    root.append(box);
    document.documentElement.append(host);
  }

  return { show, remove };
}
