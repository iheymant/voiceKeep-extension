import { UI_STATE as S } from "../../core/states.js";
import noMeetingTab from "./no-meeting-tab.js";
import meetTabElsewhere from "./meet-tab-elsewhere.js";
import onMeetIdle from "./on-meet-idle.js";
import captionsOff from "./captions-off.js";
import ready from "./ready.js";
import capturing from "./capturing.js";
import paused from "./paused.js";
import captureBroken from "./capture-broken.js";
import meetingEnded from "./meeting-ended.js";
import needsReload from "./needs-reload.js";

export const VIEWS = {
  [S.NO_MEETING_TAB]: noMeetingTab,
  [S.MEET_TAB_ELSEWHERE]: meetTabElsewhere,
  [S.ON_MEET_IDLE]: onMeetIdle,
  [S.CAPTIONS_OFF]: captionsOff,
  [S.READY]: ready,
  [S.CAPTURING]: capturing,
  [S.PAUSED]: paused,
  [S.CAPTURE_BROKEN]: captureBroken,
  [S.MEETING_ENDED]: meetingEnded,
  [S.NEEDS_RELOAD]: needsReload,
};

export const PRIMARY_LABEL = {
  "open-meet": "Open Google Meet",
  switch: "Go to the meeting tab",
  "got-it": "Got it",
  start: "Start capture",
  pause: "Pause",
  resume: "Resume",
  "copy-diagnostics": "Copy diagnostics",
  download: "Download transcript",
  "reload-tab": "Reload tab",
};
