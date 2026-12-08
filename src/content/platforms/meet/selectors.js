// Meet DOM
export const SELECTORS = Object.freeze({
  captionContainer: [
    '[aria-label="Captions"]',
  ],
  block: [
    ":scope > *",
  ],
  blockIgnoreMarker: [
    '[aria-label="Jump to the most recent captions"]',
  ],
  speaker: [
    ":scope > :nth-child(1)",
  ],
  text: [
    ":scope > :nth-child(2)",
  ],
  // Inside a block: the speaker's profile picture (an <img>). Optional: without it, exports
  // show initials instead of a picture.
  avatar: [],

  // CC button reading. Never gates capture on its own.
  captionsButtonOn: [
    '[aria-label="Turn off captions"]',
  ],
  captionsButtonOff: [],

  inCall: [],
  lobby: [],
  ended: [],
  title: [],
  roster: [],
});

export const URL_PATTERNS = Object.freeze({
  meetingCode: /^\/([a-z]{3}-[a-z]{4}-[a-z]{3})(?:\/|$)/i,
  home: /^\/(?:landing)?\/?$/i,
});
