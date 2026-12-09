import { uuid } from "../../shared/utils/ids.js";
import { cleanText, joinText } from "../../shared/utils/text.js";

const tokens = (t) => t.split(/\s+/).filter(Boolean);
// Case and punctuation are ignored so "hello world" -> "Hello, world." counts as the
// same words (a punctuation revision), not as new speech.
const norm = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

const LCS_WORD_CAP = 300;

function lcsRatio(a, b) {
  a = a.slice(-LCS_WORD_CAP);
  b = b.slice(-LCS_WORD_CAP);
  if (!a.length || !b.length) return 0;
  let prev = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const cur = [0];
    for (let j = 1; j <= b.length; j++) {
      cur[j] =
        a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[b.length] / Math.max(a.length, b.length);
}

function isExtension(o, n) {
  if (!o.length || n.length < o.length) return false;
  for (let i = 0; i < o.length - 1; i++) if (o[i] !== n[i]) return false;
  const last = o.length - 1;
  return n[last] === o[last] || n[last].startsWith(o[last]);
}

// Largest k such that the last k old words equal the first k new words (k < old length,
// otherwise nothing scrolled off).
function slideOverlap(o, n, minWords) {
  for (let k = Math.min(o.length - 1, n.length); k >= minWords; k--) {
    let same = true;
    for (let i = 0; i < k; i++) {
      if (o[o.length - k + i] !== n[i]) {
        same = false;
        break;
      }
    }
    if (same) return k;
  }
  return 0;
}

export function classifyChange(oldText, newText, cfg) {
  if (oldText === newText) return "same";
  const on = tokens(oldText).map(norm);
  const nn = tokens(newText).map(norm);
  if (isExtension(on, nn)) return "extension";
  if (slideOverlap(on, nn, cfg.minSlideWords)) return "slide";
  if (lcsRatio(on, nn) >= cfg.similarityThreshold) return "revision";
  return "unrelated";
}

function scrolledOff(oldText, newText, cfg) {
  const o = tokens(oldText);
  const k = slideOverlap(
    o.map(norm),
    tokens(newText).map(norm),
    cfg.minSlideWords,
  );
  return o.slice(0, o.length - k).join(" ");
}

export function createMergeStrategy(settings, { genId = uuid } = {}) {
  const cfg = {
    mode: settings.merge.mode,
    similarityThreshold: settings.merge.similarityThreshold,
    continuationWindowMs: settings.merge.continuationWindowMs,
    minSlideWords: settings.merge.minSlideWords,
    stabilityDelayMs: settings.capture.stabilityDelayMs,
  };
  const overwrite = cfg.mode !== "append-delta";

  const blocks = new Map();
  const lastBySpeaker = new Map();

  function dropBlock(id) {
    const b = blocks.get(id);
    if (b?.entry) b.entry.owner = null;
    blocks.delete(id);
  }

  function newBlock(c, now) {
    return {
      speaker: c.speaker,
      text: "",
      committedText: "",
      prefix: "",
      entry: null,
      dirty: false,
      dirtySince: now,
      lastChange: now,
    };
  }

  function setText(b, text, now) {
    if (b.text === text) return;
    if (!b.dirty) b.dirtySince = now;
    b.text = text;
    b.dirty = true;
    b.lastChange = now;
  }

  function appendEntry(b, text, ops) {
    const rec = {
      id: genId(),
      speaker: b.speaker,
      text,
      updatedTime: b.lastChange,
      owner: b,
    };
    ops.push({
      type: "append",
      entry: {
        id: rec.id,
        speaker: rec.speaker,
        text,
        startTime: b.dirtySince,
        updatedTime: b.lastChange,
      },
    });
    b.entry = rec;
    b.committedText = b.text;
    b.prefix = "";
    lastBySpeaker.set(b.speaker, rec);
  }

  function updateEntry(b, text, ops) {
    b.entry.text = text;
    b.entry.updatedTime = b.lastChange;
    ops.push({
      type: "update",
      id: b.entry.id,
      text,
      updatedTime: b.lastChange,
    });
    b.committedText = b.text;
  }

  function findContinuation(b) {
    if (!overwrite) return null;
    const rec = lastBySpeaker.get(b.speaker);
    if (!rec || b.lastChange - rec.updatedTime > cfg.continuationWindowMs)
      return null;
    if (rec.owner && rec.owner !== b) return null;
    const kind = classifyChange(rec.text, b.text, cfg);
    return kind === "unrelated" ? null : rec;
  }

  function commit(b, ops) {
    if (!b.dirty) return;
    b.dirty = false;
    const text = b.text;
    if (!text) return;

    if (b.entry === null) {
      const continued = findContinuation(b);
      if (continued) {
        b.entry = continued;
        continued.owner = b;
        b.committedText = continued.text;
        b.prefix = "";
      } else {
        appendEntry(b, text, ops);
        return;
      }
    }

    const kind = classifyChange(b.committedText, text, cfg);

    if (!overwrite) {
      if (kind === "same") return;
      const rest = text.startsWith(b.committedText)
        ? cleanText(text.slice(b.committedText.length))
        : text;
      b.committedText = text;
      if (rest) appendEntry(b, rest, ops);
      b.committedText = text;
      return;
    }

    switch (kind) {
      case "same":
        return;
      case "unrelated":
        return appendEntry(b, text, ops);
      case "slide":
        b.prefix = joinText(b.prefix, scrolledOff(b.committedText, text, cfg));
        return updateEntry(b, joinText(b.prefix, text), ops);
      default:
        return updateEntry(b, joinText(b.prefix, text), ops);
    }
  }

  return {
    ingest(captions, now) {
      const ops = [];
      const seen = new Set();

      for (const c of captions) {
        seen.add(c.blockId);
        let b = blocks.get(c.blockId);

        if (b && b.speaker !== c.speaker) {
          commit(b, ops);
          dropBlock(c.blockId);
          b = undefined;
        }
        if (!b) {
          b = newBlock(c, now);
          blocks.set(c.blockId, b);
        }
        if (b.ignoreUntilChange && b.text === c.text) continue;
        b.ignoreUntilChange = false;
        setText(b, c.text, now);
      }

      for (const [id, b] of blocks) {
        if (!seen.has(id)) {
          commit(b, ops);
          dropBlock(id);
        }
      }
      return ops;
    },

    tick(now) {
      const ops = [];
      for (const b of blocks.values()) {
        if (b.dirty && now - b.lastChange >= cfg.stabilityDelayMs)
          commit(b, ops);
      }
      return ops;
    },

    nextDueTime() {
      let due = null;
      for (const b of blocks.values()) {
        if (b.dirty)
          due =
            due === null
              ? b.lastChange + cfg.stabilityDelayMs
              : Math.min(due, b.lastChange + cfg.stabilityDelayMs);
      }
      return due;
    },

    flush() {
      const ops = [];
      for (const b of blocks.values()) commit(b, ops);
      return ops;
    },

    seal() {
      const ops = this.flush();
      lastBySpeaker.clear();
      for (const b of blocks.values()) {
        if (b.entry) b.entry.owner = null;
        b.entry = null;
        b.committedText = "";
        b.prefix = "";
        b.dirty = false;
        b.ignoreUntilChange = true;
      }
      return ops;
    },

    armIgnore(captions, now) {
      for (const c of captions) {
        let b = blocks.get(c.blockId);
        if (!b || b.speaker !== c.speaker) {
          b = newBlock(c, now);
          blocks.set(c.blockId, b);
        }
        b.text = c.text;
        b.dirty = false;
        b.ignoreUntilChange = true;
      }
    },

    reset() {
      lastBySpeaker.clear();
      for (const b of blocks.values()) {
        if (b.entry) b.entry.owner = null;
        b.entry = null;
        b.committedText = "";
        b.prefix = "";
        b.dirty = false;
        b.ignoreUntilChange = true;
      }
    },
  };
}
