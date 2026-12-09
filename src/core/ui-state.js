import {
  UI_STATE as S,
  PRIMARY_ACTION,
  ATTENTION_RANK,
  IN_CALL_STATES,
} from "./states.js";

export const ENDED_TTL_MS = 10 * 60_000;

export function tabState(snap, { now }) {
  if (snap.stale) {
    return snap.stale.reason === "unreachable"
      ? { state: S.MEET_TAB_ELSEWHERE, variant: "asleep" }
      : { state: S.NEEDS_RELOAD, variant: null };
  }
  if (snap.page === "ended") {
    const fresh = !snap.acknowledgedAt && now - snap.endedAt <= ENDED_TTL_MS;
    return fresh
      ? { state: S.MEETING_ENDED, variant: null }
      : { state: S.ON_MEET_IDLE, variant: "home" };
  }
  if (snap.page === "home" || snap.page === "unknown")
    return { state: S.ON_MEET_IDLE, variant: "home" };
  if (snap.page === "lobby") return { state: S.ON_MEET_IDLE, variant: "lobby" };

  if (snap.captions === "unreadable")
    return { state: S.CAPTURE_BROKEN, variant: null };
  if (snap.captions !== "on")
    return {
      state: S.CAPTIONS_OFF,
      variant: snap.counters.entries > 0 ? "hadEntries" : null,
    };
  if (snap.recorder === "paused") return { state: S.PAUSED, variant: null };
  if (snap.recorder === "ready") return { state: S.READY, variant: null };
  return { state: S.CAPTURING, variant: null };
}

function banners(snap, flags) {
  const out = [];
  const dismissed = flags.dismissedBanners ?? [];
  if (snap.saveHealth === "retrying")
    out.push({ id: "save-retrying", tone: "info" });
  if (snap.saveHealth === "failing")
    out.push({ id: "save-failing", tone: "error" });
  if (snap.saveHealth === "quota")
    out.push({ id: "storage-full", tone: "error" });
  if (snap.wipedAt && !dismissed.includes(`wiped:${snap.wipedAt}`)) {
    out.push({ id: "wiped", tone: "info", key: `wiped:${snap.wipedAt}` });
  }
  return out;
}

function pickByRank(tabs) {
  return [...tabs].sort(
    (a, b) =>
      ATTENTION_RANK[b.state] - ATTENTION_RANK[a.state] ||
      b.entry.seenAt - a.entry.seenAt,
  )[0];
}

export function selectUiState({ registry, activeTabId, flags = {}, now }) {
  const overlays = flags.onboardingDone ? [] : ["first-run"];
  const tabs = registry.map((entry) => ({
    entry,
    ...tabState(entry.snapshot, { now }),
  }));

  if (!tabs.length) {
    const ended = flags.lastEnded;
    const justEnded =
      ended &&
      ended.status === "complete" &&
      !ended.acknowledgedAt &&
      ended.endedAt &&
      now - ended.endedAt <= ENDED_TTL_MS;
    return {
      state: justEnded ? S.MEETING_ENDED : S.NO_MEETING_TAB,
      variant: null,
      focus: null,
      fromStorage: justEnded ? ended : null,
      others: [],
      chips: [],
      banners: [],
      overlays,
      primary: PRIMARY_ACTION[justEnded ? S.MEETING_ENDED : S.NO_MEETING_TAB],
    };
  }

  const focus =
    tabs.find((t) => t.entry.tabId === activeTabId) ?? pickByRank(tabs);
  const elsewhere = focus.entry.tabId !== activeTabId;
  let { state, variant } = focus;

  if (elsewhere && (state === S.ON_MEET_IDLE || state === S.MEETING_ENDED)) {
    variant = state === S.MEETING_ENDED ? "ended" : variant;
    state = S.MEET_TAB_ELSEWHERE;
  }

  const primary =
    state === S.CAPTIONS_OFF && elsewhere ? "switch" : PRIMARY_ACTION[state];

  return {
    state,
    variant,
    focus: focus.entry,
    fromStorage: null,
    elsewhere,
    chips: elsewhere && state !== S.MEET_TAB_ELSEWHERE ? ["elsewhere"] : [],
    others: tabs
      .filter((t) => t !== focus && IN_CALL_STATES.includes(t.state))
      .map((t) => ({ entry: t.entry, state: t.state })),
    banners: banners(focus.entry.snapshot, flags),
    overlays,
    primary,
  };
}
