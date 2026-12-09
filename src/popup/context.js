export async function getContext() {
  const forced = new URLSearchParams(location.search).get("tabId");
  if (forced) return { tabId: Number(forced), windowId: null };
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    return { tabId: tab?.id ?? null, windowId: tab?.windowId ?? null };
  } catch {
    return { tabId: null, windowId: null };
  }
}
