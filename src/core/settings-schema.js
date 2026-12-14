const def = (key, type, dflt, label, extra = {}) => ({
  key,
  type,
  default: dflt,
  label,
  group: key.split(".")[0],
  level: "basic",
  applies: "live",
  since: "0.2.0",
  ...extra,
});

export const GROUPS = Object.freeze({
  recording: "Capture",
  capture: "Capture",
  merge: "Capture",
  storage: "Saving",
  export: "Export",
  appearance: "Appearance",
  ui: "Popup",
  hints: "Hints",
  features: "Features",
  debug: "Advanced",
});

export const BASE_SCHEMA = [
  def(
    "recording.autoStart",
    "boolean",
    true,
    "Start capturing automatically when captions are on",
  ),

  def(
    "capture.rejoinMergeMinutes",
    "int",
    5,
    "Treat a rejoin within this time as the same transcript",
    {
      validate: { min: 0, max: 60 },
      unit: "min",
      since: "0.2.0",
      applies: "next-session",
    },
  ),
  def(
    "capture.captionsOffGraceMs",
    "int",
    3000,
    "Wait before reporting captions off",
    {
      level: "advanced",
      validate: { min: 1000, max: 10000 },
      unit: "ms",
      since: "0.2.0",
    },
  ),
  def(
    "capture.unreadableAfterMs",
    "int",
    20000,
    "Wait before reporting captions unreadable",
    {
      level: "advanced",
      validate: { min: 5000, max: 120000 },
      unit: "ms",
      since: "0.2.0",
    },
  ),
  def("capture.stabilityDelayMs", "int", 1200, "Caption settle time", {
    level: "advanced",
    validate: { min: 300, max: 5000 },
    unit: "ms",
    help: "A caption must stay unchanged this long before it is stored.",
  }),
  def("capture.pollIntervalMs", "int", 2000, "Caption area lookup interval", {
    level: "advanced",
    validate: { min: 500, max: 10000 },
    unit: "ms",
  }),
  def("capture.scanThrottleMs", "int", 100, "Caption scan throttle", {
    level: "advanced",
    validate: { min: 25, max: 1000 },
    unit: "ms",
  }),

  def(
    "capture.captureAvatars",
    "boolean",
    true,
    "Save speakers' profile pictures",
    {
      since: "0.2.0",
      applies: "next-session",
      help: "Small copies are stored on this device with the transcript and used in downloads. Might not work in current version (under building).",
    },
  ),
  def("merge.mode", "enum", "overwrite", "Revised captions", {
    level: "advanced",
    validate: { options: ["overwrite", "append-delta"] },
    help: "overwrite updates an entry when Meet revises it. append-delta only ever appends (0.1.x behaviour).",
  }),
  def("merge.similarityThreshold", "number", 0.5, "Revision similarity", {
    level: "advanced",
    validate: { min: 0.1, max: 1, step: 0.05 },
  }),
  def("merge.continuationWindowMs", "int", 15000, "Continuation window", {
    level: "advanced",
    validate: { min: 0, max: 120000 },
    unit: "ms",
  }),
  def("merge.minSlideWords", "int", 4, "Minimum scroll overlap", {
    level: "advanced",
    validate: { min: 2, max: 20 },
    unit: "words",
  }),

  def("storage.maxMeetings", "int", 25, "Meetings to keep", {
    validate: { min: 5, max: 200 },
    level: "hidden",
  }),
  def(
    "storage.retentionDays",
    "int",
    0,
    "Delete meetings older than this (0 = never)",
    {
      validate: { min: 0, max: 365 },
      unit: "days",
      since: "0.2.0",
    },
  ),
  def(
    "storage.saveDebounceMs",
    "int",
    2000,
    "Save this long after the last caption",
    {
      level: "advanced",
      validate: { min: 500, max: 5000 },
      unit: "ms",
      since: "0.2.0",
    },
  ),
  def("storage.autoSaveIntervalMs", "int", 10000, "Safety save interval", {
    level: "advanced",
    validate: { min: 2000, max: 60000 },
    unit: "ms",
  }),
  def(
    "storage.autoPruneOnFull",
    "boolean",
    true,
    "When storage is full, delete the oldest meeting",
    { since: "0.2.0" },
  ),

  def("export.defaultFormat", "enum", "html", "Default download format", {
    validate: { options: ["html", "txt"] },
  }),
  def("export.showTimestamps", "boolean", true, "Include timestamps"),
  def(
    "export.turnGapMs",
    "int",
    60000,
    "Pause that starts a new speaker turn",
    {
      level: "advanced",
      validate: { min: 5000, max: 600000 },
      unit: "ms",
    },
  ),
  def(
    "export.filenameTemplate",
    "string",
    "VoiceKeep_{code}_{date}_{time}_{id}",
    "File name pattern",
    {
      level: "advanced",
      validate: { maxLength: 120, pattern: "^[A-Za-z0-9_{}.\\- ]+$" },
      since: "0.2.0",
      level: "hidden",
      help: "Tokens: {code} {date} {time} {id} {platform}",
    },
  ),
  def(
    "export.showAvatars",
    "boolean",
    true,
    "Show profile pictures in downloads",
    {
      since: "0.2.0",
      help: "Needs captured pictures (see Capture). Speakers without one get their initials.",
    },
  ),
  def(
    "export.scrollTranscript",
    "boolean",
    true,
    "Scrollable transcript panel in the HTML document",
    {
      since: "0.2.0",
      help: "Printing and Save as PDF always use the full text as normal pages.",
    },
  ),
  def(
    "export.headerTitleTemplate",
    "string",
    "VoiceKeep Transcript | {platform}",
    "Document title",
    {
      since: "0.2.0",
      validate: { maxLength: 120 },
      level: "hidden",
      help: "Tokens: {platform} {title} {code} {date} {time} {duration} {participants} {entries}",
    },
  ),
  def(
    "export.headerSubtitleTemplate",
    "string",
    "{title}",
    "Document subtitle",
    {
      since: "0.2.0",
      validate: { maxLength: 160 },
      level: "hidden",
      help: "Same tokens. Leave empty for no subtitle.",
    },
  ),
  def(
    "export.brandName",
    "string",
    "VoiceKeep",
    "Name in the document's top bar",
    { since: "0.2.0", validate: { maxLength: 40 }, level: "hidden" },
  ),
  def(
    "export.footerText",
    "string",
    "Generated by VoiceKeep on {generated} | Download Voicekeep - 0xhemant.com/builds/voicekeep",
    "Document footer",
    {
      since: "0.2.0",
      validate: { maxLength: 160 },
      level: "hidden",
      help: "Same tokens, plus {generated}.",
    },
  ),
  def("export.accentColor", "string", "", "Accent color of the document", {
    since: "0.2.0",
    validate: { maxLength: 7, pattern: "^(#[0-9a-fA-F]{6})?$" },
    level: "hidden",
    help: "A hex color such as #0071e3. Empty uses the default.",
  }),
  def(
    "export.includeGaps",
    "boolean",
    true,
    "Mark paused and captions-off periods in exports",
    { since: "0.2.0" },
  ),

  // The list of languages is filled in by features/settings.js from src/locales/.
  def("appearance.language", "enum", "auto", "Language", {
    validate: { options: ["auto"] },
    help: "Automatic follows your browser's language.",
  }),
  def("appearance.theme", "enum", "system", "Theme", {
    validate: { options: ["system", "light", "dark"] },
  }),

  def(
    "ui.showLastCaption",
    "boolean",
    true,
    "Show the latest caption in the popup",
    { since: "0.2.0" },
  ),
  def(
    "ui.globalBadge",
    "boolean",
    true,
    "Show REC on every tab while capturing",
    { since: "0.2.0" },
  ),

  def(
    "hints.inPageCaptionsHint",
    "boolean",
    false,
    "Show a hint in Meet when captions are off",
    { since: "0.2.0" },
  ),
  def(
    "hints.staleBanner",
    "boolean",
    true,
    "Warn in Meet when VoiceKeep needs a reload",
    { since: "0.2.0" },
  ),

  def("debug", "boolean", false, "Debug logging", { level: "advanced" }),
];
