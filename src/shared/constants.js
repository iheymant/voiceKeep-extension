export const APP_NAME = "VoiceKeep";
export const LOG_PREFIX = "[VoiceKeep]";
export const UNKNOWN_SPEAKER = "Unknown";

export const STORAGE_KEYS = Object.freeze({
  SETTINGS: "vk:settings",
  INDEX: "vk:index",
  MEETING_PREFIX: "vk:meeting:",
  SCHEMA: "vk:schema",
  ONBOARDING: "vk:onboarding",
  KNOWN_TABS: "vk:known-tabs",
  BACKUP_PREFIX: "vk:backup:",
  LEGACY_MEETINGS: "meetings",
  LIVE: "vk:live",
  PREF_PREFIX: "vk:pref:",
});

export const meetingKey = (id) => `${STORAGE_KEYS.MEETING_PREFIX}${id}`;
export const prefKey = (platform, code) =>
  `${STORAGE_KEYS.PREF_PREFIX}${platform}:${code}`;

export const PREF_TTL_MS = 6 * 60 * 60_000;
export const UNDO_WINDOW_MS = 8000;
