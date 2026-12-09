import { UI_STATE as S } from "./states.js";

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export const STATE_COPY = {
  [S.NO_MEETING_TAB]: () => ({
    pill: "Not in a meeting",
    heading: "Open Google Meet to start capturing",
    helper:
      "VoiceKeep reads the captions Meet already shows and keeps a transcript on this device. No audio or video is recorded.",
  }),

  [S.MEET_TAB_ELSEWHERE]: ({ variant, code }) => ({
    pill: "Meeting is in another tab",
    heading:
      variant === "home"
        ? "Meet is open in another tab"
        : variant === "ended"
          ? "That meeting has ended and is saved"
          : variant === "asleep"
            ? "That tab is asleep"
            : "Your meeting is in another tab",
    helper:
      variant === "lobby"
        ? `You're in the lobby of ${code}. Switch to it to join and turn on captions.`
        : variant === "asleep"
          ? "Switching to it wakes it up."
          : variant === "ended"
            ? "Switch to it, or download the transcript from the list below."
            : "Switch to it to join or start a call.",
  }),

  [S.ON_MEET_IDLE]: ({ variant }) =>
    variant === "lobby"
      ? {
          pill: "In the lobby",
          heading: "Ready to join?",
          helper: "Join the meeting. Capture starts when captions are on.",
        }
      : {
          pill: "On Google Meet",
          heading: "Join or start a meeting",
          helper:
            "Capture starts when captions are on. Nothing is saved from the home page.",
        },

  [S.CAPTIONS_OFF]: ({ variant, entries, platform }) => {
    const toggle = platform?.captionsToggle;
    return {
      pill: "Captions are off",
      heading: "Turn on captions (CC) to start capturing",
      helper:
        variant === "hadEntries"
          ? `${plural(entries, "Message is", "Messages are")} saved. Turn captions back on to continue in the same transcript.`
          : "There is nothing to save until captions are on.",
      tip: toggle
        ? `Tip: press ${toggle.key} in the meeting, or use the ${toggle.label} button at the bottom of the screen.`
        : null,
    };
  },

  [S.READY]: () => ({
    pill: "Ready to capture",
    heading: "Captions are on. Ready to capture",
    helper: "Nothing is saved until you press Start.",
  }),

  [S.CAPTURING]: () => ({
    pill: "Capturing",
    heading: "Capturing this meeting",
    helper: "Saved automatically every few seconds.",
  }),

  [S.PAUSED]: () => ({
    pill: "Paused",
    heading: "Capture is paused",
    helper: "Captions spoken while paused are not saved.",
  }),

  [S.CAPTURE_BROKEN]: ({ entries }) => ({
    pill: "Can't read captions",
    heading: "Captions look on, but VoiceKeep can't read them",
    helper: `Meet may have changed its page. Your ${plural(entries, "Message", "Messages")} so far ${entries === 1 ? "is" : "are"} safe.`,
  }),

  [S.MEETING_ENDED]: ({ title }) => ({
    pill: "Meeting ended",
    heading: title || "Meeting ended",
    helper: "Saved on this device. Find it later under Saved meetings.",
  }),

  [S.NEEDS_RELOAD]: () => ({
    pill: "Reload needed",
    heading: "Reload this tab to keep capturing",
    helper:
      "VoiceKeep was updated and this tab is still running the old version. Everything captured up to a few seconds ago is saved.",
    note: "Reloading makes you leave the call; you can rejoin with the same link.",
  }),
};

export const FIRST_RUN = {
  title: "Welcome to VoiceKeep",
  steps: [
    "Open a Meet call",
    "Turn on captions (CC)",
    "Download your transcript when it ends",
  ],
  privacy:
    "Everything stays on this device. VoiceKeep also captures what others say, so let people know you're taking notes.",
  reload: "Already have Meet open? Reload that tab once.",
};

export const BANNERS = {
  "save-retrying": "Saving is taking longer than usual. Retrying…",
  "save-failing": "Can't save to this device. Download now so nothing is lost.",
  "storage-full":
    "Browser storage is full. Delete old meetings or download this one.",
  wiped: "Saved data was deleted. New captions are saved as a new transcript.",
};

export const TOASTS = {
  unreachable: "Couldn't reach the meeting tab. Reload it and try again.",
  timeout: "That took too long. Try again.",
  actionFailed: (verb, reason) => `Couldn't ${verb} capture: ${reason}.`,
  cleared: "Transcript cleared.",
  exportFailed: (format, reason) =>
    `Couldn't create the ${format} file: ${reason}.`,
  copied: "Copied to clipboard.",
  clipboardBlocked: "Couldn't copy. Download the file instead.",
  unknownState:
    "VoiceKeep isn't sure what Meet is doing. Your saved meetings are safe.",
};

export const LIST = {
  empty: "Nothing saved yet. Meetings appear here once captions are captured.",
  pruneNote: (max, notDownloaded) =>
    `Older meetings are removed after ${max}.${notDownloaded ? ` ${notDownloaded} not downloaded yet.` : ""}`,
  recovered: "Recovered after an interruption",
};

export const TOOLTIPS = {
  [S.CAPTURING]: ({ entries }) =>
    `VoiceKeep - capturing, ${plural(entries, "Message", "Messages")}`,
  [S.PAUSED]: () => "VoiceKeep - paused",
  [S.READY]: () => "VoiceKeep - ready to capture",
  [S.CAPTIONS_OFF]: () => "VoiceKeep - captions are off",
  [S.CAPTURE_BROKEN]: () => "VoiceKeep - can't read captions",
  [S.NEEDS_RELOAD]: () => "VoiceKeep - reload the tab",
  [S.MEETING_ENDED]: () => "VoiceKeep - meeting saved",
  default: () => "VoiceKeep",
};

export const tooltipFor = (state, ctx) =>
  (TOOLTIPS[state] ?? TOOLTIPS.default)(ctx ?? {});
