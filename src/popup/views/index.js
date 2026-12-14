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

// Which text key each primary button uses. The words are in src/locales/en.js.
export const PRIMARY_LABEL = {
  "open-meet": "btn.openMeet",
  switch: "btn.switch",
  "got-it": "btn.gotIt",
  start: "btn.start",
  pause: "btn.pause",
  resume: "btn.resume",
  "copy-diagnostics": "btn.copyDiagnostics",
  download: "btn.download",
  "reload-tab": "btn.reloadTab",
};
