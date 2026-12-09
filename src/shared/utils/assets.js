export async function loadText(path) {
  const response = await fetch(chrome.runtime.getURL(path));
  if (!response.ok)
    throw new Error(`Could not load ${path} (${response.status})`);
  return response.text();
}
