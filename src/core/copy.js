import { UI_STATE as S } from "./states.js";

// Which text each state shows, and when. The words themselves are in src/locales/en.js (and the
// other language files). Every function takes the translate function t() as its second argument,
// so this file stays free of the browser.

const variantOf = (variant, known) =>
  known.includes(variant) ? variant : "default";

export const STATE_COPY = {
  [S.NO_MEETING_TAB]: (_ctx, t) => ({
    pill: t("state.noMeetingTab.pill"),
    heading: t("state.noMeetingTab.heading"),
    helper: t("state.noMeetingTab.helper"),
  }),

  [S.MEET_TAB_ELSEWHERE]: ({ variant, code }, t) => ({
    pill: t("state.meetElsewhere.pill"),
    heading: t(
      `state.meetElsewhere.heading.${variantOf(variant, ["home", "ended", "asleep"])}`,
    ),
    helper: t(
      `state.meetElsewhere.helper.${variantOf(variant, ["lobby", "asleep", "ended"])}`,
      { code },
    ),
  }),

  [S.ON_MEET_IDLE]: ({ variant }, t) => {
    const kind = variant === "lobby" ? "lobby" : "home";
    return {
      pill: t(`state.onMeetIdle.${kind}.pill`),
      heading: t(`state.onMeetIdle.${kind}.heading`),
      helper: t(`state.onMeetIdle.${kind}.helper`),
    };
  },

  [S.CAPTIONS_OFF]: ({ variant, entries, platform }, t) => {
    const toggle = platform?.captionsToggle;
    return {
      pill: t("state.captionsOff.pill"),
      heading: t("state.captionsOff.heading"),
      helper:
        variant === "hadEntries"
          ? t("state.captionsOff.helperSaved", { count: entries })
          : t("state.captionsOff.helperEmpty"),
      tip: toggle
        ? t("state.captionsOff.tip", { key: toggle.key, label: toggle.label })
        : null,
    };
  },

  [S.READY]: (_ctx, t) => ({
    pill: t("state.ready.pill"),
    heading: t("state.ready.heading"),
    helper: t("state.ready.helper"),
  }),

  [S.CAPTURING]: (_ctx, t) => ({
    pill: t("state.capturing.pill"),
    heading: t("state.capturing.heading"),
    helper: t("state.capturing.helper"),
  }),

  [S.PAUSED]: (_ctx, t) => ({
    pill: t("state.paused.pill"),
    heading: t("state.paused.heading"),
    helper: t("state.paused.helper"),
  }),

  [S.CAPTURE_BROKEN]: ({ entries }, t) => ({
    pill: t("state.captureBroken.pill"),
    heading: t("state.captureBroken.heading"),
    helper: t("state.captureBroken.helper", { count: entries }),
  }),

  [S.MEETING_ENDED]: ({ title }, t) => ({
    pill: t("state.meetingEnded.pill"),
    heading: title || t("state.meetingEnded.heading"),
    helper: t("state.meetingEnded.helper"),
  }),

  [S.NEEDS_RELOAD]: (_ctx, t) => ({
    pill: t("state.needsReload.pill"),
    heading: t("state.needsReload.heading"),
    helper: t("state.needsReload.helper"),
    note: t("state.needsReload.note"),
  }),
};

export const firstRun = (t) => ({
  title: t("firstRun.title"),
  steps: [t("firstRun.step1"), t("firstRun.step2"), t("firstRun.step3")],
  privacy: t("firstRun.privacy"),
  reload: t("firstRun.reload"),
});

// Banner ids come from the worker ("save-retrying" ...). Unknown ids show the id itself.
export const bannerText = (id, t) => {
  const key = `banner.${id}`;
  const text = t(key);
  return text === key ? id : text;
};

// Toolbar icon hover text. Which key goes with which state.
const TOOLTIP_KEY = {
  [S.CAPTURING]: "tooltip.capturing",
  [S.PAUSED]: "tooltip.paused",
  [S.READY]: "tooltip.ready",
  [S.CAPTIONS_OFF]: "tooltip.captionsOff",
  [S.CAPTURE_BROKEN]: "tooltip.captureBroken",
  [S.NEEDS_RELOAD]: "tooltip.needsReload",
  [S.MEETING_ENDED]: "tooltip.meetingEnded",
};

export const tooltipFor = (state, ctx, t) =>
  t(TOOLTIP_KEY[state] ?? "tooltip.default", { count: ctx?.entries ?? 0 });
