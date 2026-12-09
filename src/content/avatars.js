const SIZE = 64;
const MAX_SPEAKERS = 40;
const MAX_ATTEMPTS = 2;
const LOAD_TIMEOUT_MS = 5000;

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = setTimeout(
      () => reject(new Error("timed out")),
      LOAD_TIMEOUT_MS,
    );
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error("could not load"));
    };
    img.src = url;
  });
}

export async function pictureToDataUrl(url, { size = SIZE } = {}) {
  const img = await loadImage(url);
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  if (!side) throw new Error("empty image");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(
    img,
    (img.naturalWidth - side) / 2,
    (img.naturalHeight - side) / 2,
    side,
    side,
    0,
    0,
    size,
    size,
  );
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function createAvatarCollector({
  logger,
  onChange,
  load = pictureToDataUrl,
}) {
  const pictures = new Map();
  const attempts = new Map();
  const pending = new Set();

  async function fetchFor(speaker, url) {
    pending.add(speaker);
    attempts.set(speaker, (attempts.get(speaker) ?? 0) + 1);
    try {
      pictures.set(speaker, await load(url));
      onChange();
    } catch (err) {
      logger.debug(
        `no picture saved for a speaker (${err.message}); exports will use initials`,
      );
    } finally {
      pending.delete(speaker);
    }
  }

  return {
    see(captions) {
      for (const c of captions) {
        if (!c.avatarUrl || !/^(https:|data:image\/)/.test(c.avatarUrl))
          continue;
        if (pictures.has(c.speaker) || pending.has(c.speaker)) continue;
        if ((attempts.get(c.speaker) ?? 0) >= MAX_ATTEMPTS) continue;
        if (pictures.size + pending.size >= MAX_SPEAKERS) continue;
        fetchFor(c.speaker, c.avatarUrl);
      }
    },
    forSpeakers: (names) =>
      Object.fromEntries(
        names.filter((n) => pictures.has(n)).map((n) => [n, pictures.get(n)]),
      ),
  };
}
