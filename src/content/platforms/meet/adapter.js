import { SELECTORS, URL_PATTERNS } from "./selectors.js";
import { createCaptionObserver } from "./caption-observer.js";
import { queryFirst, queryAll } from "../dom-utils.js";

const found = (doc, group) => Boolean(queryFirst(doc, SELECTORS[group]));

export const meetAdapter = {
  id: "meet",
  frames: "top",
  captionKind: "revising",

  matches: (loc) => loc.hostname === "meet.google.com",

  getMeetingCode(loc) {
    const m = loc.pathname.match(URL_PATTERNS.meetingCode);
    return m ? m[1].toLowerCase() : null;
  },

  detect(doc, loc) {
    try {
      const code = this.getMeetingCode(loc);
      const container = found(doc, "captionContainer");
      const evidence = {
        captionContainer: container,
        captionsButtonOn: found(doc, "captionsButtonOn"),
        captionsButtonOff: found(doc, "captionsButtonOff"),
        inCall: found(doc, "inCall"),
        lobby: found(doc, "lobby"),
        ended: found(doc, "ended"),
      };

      let page;
      let confidence = "high";
      if (!code) page = "home";
      else if (evidence.ended) page = "ended";
      else if (evidence.lobby) page = "lobby";
      else if (evidence.inCall) page = "in-call";
      else {
        page = "in-call";
        confidence = "low";
      }

      return {
        page,
        confidence,
        ended: page === "ended" ? { reason: "left" } : undefined,
        captions: evidence.captionsButtonOn
          ? "on"
          : evidence.captionsButtonOff
            ? "off"
            : "unknown",
        container,
        title: null,
        participants: null,
        uiLanguage: doc.documentElement?.lang || null,
        evidence,
      };
    } catch {
      return {
        page: "home",
        confidence: "low",
        captions: "unknown",
        container: false,
        title: null,
        participants: null,
        uiLanguage: null,
        evidence: {},
      };
    }
  },

  selfTest(doc = document) {
    const count = (list) =>
      Math.max(
        0,
        ...list.map((sel) => {
          try {
            return doc.querySelectorAll(sel).length;
          } catch {
            return 0;
          }
        }),
      );
    const groups = {};
    for (const name of [
      "captionContainer",
      "captionsButtonOn",
      "captionsButtonOff",
      "inCall",
      "lobby",
      "ended",
      "title",
      "roster",
    ]) {
      groups[name] = count(SELECTORS[name]);
    }
    const container = queryFirst(doc, SELECTORS.captionContainer);
    if (container) {
      const blocks = queryAll(container, SELECTORS.block);
      groups.block = blocks.length;
      groups.speaker = blocks.filter((b) =>
        queryFirst(b, SELECTORS.speaker),
      ).length;
      groups.text = blocks.filter((b) => queryFirst(b, SELECTORS.text)).length;
      groups.avatar = blocks.filter((b) =>
        queryFirst(b, SELECTORS.avatar),
      ).length;
    }
    return { groups };
  },

  createCaptionSource(options) {
    return createCaptionObserver(options);
  },
};
