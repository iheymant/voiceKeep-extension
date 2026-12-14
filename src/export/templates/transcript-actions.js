const $ = (id) => document.getElementById(id);
// Words for the script. The exporter writes them into the file as window.VK_TEXT.
const T = window.VK_TEXT ?? {};
const phrase = (forms, n, vars) => {
  const rule = new Intl.PluralRules(T.locale || "en").select(n);
  const text = forms?.[rule] ?? forms?.other ?? "";
  return text.replace(/\{(\w+)\}/g, (all, k) => (k in vars ? vars[k] : all));
};
const turns = () => [...document.querySelectorAll("[data-turn]")];
const gaps = () => [...document.querySelectorAll("[data-gap]")];
const entries = () => [...document.querySelectorAll("[data-entry]")];

let query = "";
let speaker = null;

const handlers = {
  print() {
    window.print();
  },
  async copy() {
    const text = turns()
      .filter((t) => !t.hidden)
      .map((t) => {
        const lines = [...t.querySelectorAll("[data-entry]")]
          .filter((e) => !e.hidden)
          .map((e) => e.dataset.text);
        const time = document.body.classList.contains("no-times")
          ? ""
          : ` [${t.dataset.time}]`;
        return `${t.dataset.speaker}${time}\n${lines.join("\n")}`;
      })
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setStatus(T.copied ?? "Copied");
    } catch {
      // the clipboard API is blocked for some file.
      const range = document.createRange();
      range.selectNodeContents($("vk-transcript"));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      setStatus(T.selectedToCopy ?? "Selected. Press Ctrl/Cmd+C to copy");
    }
  },
  install() {
    window.open("https://0xhemant.com/builds/voicekeep/", "_blank", "noopener");
  },
};

function setStatus(message) {
  $("vk-status").textContent = message;
  setTimeout(() => ($("vk-status").textContent = ""), 3000);
}

function highlight(el, q) {
  const text = el.dataset.text;
  el.replaceChildren();
  if (!q) return void el.append(text);
  const lower = text.toLowerCase();
  let from = 0;
  for (
    let at = lower.indexOf(q, from);
    at !== -1;
    at = lower.indexOf(q, from)
  ) {
    el.append(text.slice(from, at));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(at, at + q.length);
    el.append(mark);
    from = at + q.length;
  }
  el.append(text.slice(from));
}

function applyFilters() {
  const q = query.trim().toLowerCase();
  let shown = 0;
  for (const turn of turns()) {
    const fromSpeaker = !speaker || turn.dataset.speaker === speaker;
    let any = false;
    for (const entry of turn.querySelectorAll("[data-entry]")) {
      const match =
        fromSpeaker && (!q || entry.dataset.text.toLowerCase().includes(q));
      entry.hidden = !match;
      if (match) {
        any = true;
        shown++;
        highlight(entry, q);
      }
    }
    turn.hidden = !any;
  }
  const filtering = Boolean(q || speaker);
  gaps().forEach((g) => (g.hidden = filtering));
  $("vk-nomatch").hidden = shown > 0 || entries().length === 0;
  const total = entries().length;
  $("vk-count").textContent = filtering
    ? phrase(T.countFiltered, total, { shown, total })
    : phrase(T.count, total, { count: total });
  document
    .querySelectorAll(".speaker-chip")
    .forEach((c) =>
      c.setAttribute("aria-pressed", String(c.dataset.speaker === speaker)),
    );
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () =>
    handlers[button.dataset.action]?.(button),
  );
});
$("vk-search").addEventListener("input", (e) => {
  query = e.target.value;
  applyFilters();
});
$("vk-times")?.addEventListener("change", (e) =>
  document.body.classList.toggle("no-times", !e.target.checked),
);
document.querySelectorAll(".speaker-chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    speaker = speaker === chip.dataset.speaker ? null : chip.dataset.speaker;
    applyFilters();
  }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== $("vk-search")) {
    e.preventDefault();
    $("vk-search").focus();
  }
});

const fileBase = document.querySelector('meta[name="vk-file"]')?.content;
const pageTitle = document.title;
addEventListener("beforeprint", () => {
  if (fileBase) document.title = fileBase;
});
addEventListener("afterprint", () => {
  document.title = pageTitle;
});

const panel = $("vk-transcript");
panel.addEventListener(
  "scroll",
  () => ($("vk-top").hidden = panel.scrollTop < 300),
);
$("vk-top").addEventListener("click", () => panel.scrollTo({ top: 0 }));

applyFilters();

window.VoiceKeepDoc = { handlers, entries };
