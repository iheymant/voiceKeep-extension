// Every platform adapter must satisfy the same contract (see content/platforms/registry.js).
// Adding a platform = add its adapter to ADAPTERS below; these checks then apply to it.
import test from "node:test";
import assert from "node:assert/strict";
import { meetAdapter } from "../src/content/platforms/meet/adapter.js";

const ADAPTERS = [{ adapter: meetAdapter, goodUrl: "https://meet.google.com/abc-defg-hij", homeUrl: "https://meet.google.com/" }];

const emptyDoc = () => ({
  documentElement: { lang: "en" },
  querySelector: () => null,
  querySelectorAll: () => [],
});
const loc = (href) => new URL(href);
const PAGES = ["home", "lobby", "in-call", "ended"];
const CAPTIONS = ["on", "off", "unknown"];

for (const { adapter, goodUrl, homeUrl } of ADAPTERS) {
  test(`${adapter.id}: declares the interface`, () => {
    assert.equal(typeof adapter.id, "string");
    assert.ok(["top", "all"].includes(adapter.frames));
    assert.ok(["revising", "final"].includes(adapter.captionKind));
    for (const fn of ["matches", "getMeetingCode", "detect", "selfTest", "createCaptionSource"]) assert.equal(typeof adapter[fn], "function", fn);
  });

  test(`${adapter.id}: meeting codes come only from meeting URLs`, () => {
    assert.ok(adapter.matches(loc(goodUrl)));
    assert.equal(typeof adapter.getMeetingCode(loc(goodUrl)), "string");
    assert.equal(adapter.getMeetingCode(loc(homeUrl)), null);
    assert.equal(adapter.getMeetingCode(loc("https://meet.google.com/landing")), null);
    assert.equal(adapter.getMeetingCode(loc("https://meet.google.com/new")), null);
  });

  test(`${adapter.id}: detect never throws and returns the signal shape`, () => {
    for (const doc of [emptyDoc(), { documentElement: null, querySelector() { throw new Error("boom"); }, querySelectorAll() { throw new Error("boom"); } }]) {
      for (const url of [goodUrl, homeUrl]) {
        const s = adapter.detect(doc, loc(url));
        assert.ok(PAGES.includes(s.page), `page ${s.page}`);
        assert.ok(["high", "low"].includes(s.confidence));
        assert.ok(CAPTIONS.includes(s.captions));
        assert.equal(typeof s.container, "boolean");
      }
    }
  });

  test(`${adapter.id}: home is home, and an unknown meeting page degrades to low confidence`, () => {
    assert.equal(adapter.detect(emptyDoc(), loc(homeUrl)).page, "home");
    const s = adapter.detect(emptyDoc(), loc(goodUrl));
    assert.equal(s.page, "in-call");
    assert.equal(s.confidence, "low");
  });

  test(`${adapter.id}: selfTest reports a count per selector group`, () => {
    const { groups } = adapter.selfTest(emptyDoc());
    assert.ok(Object.keys(groups).length > 0);
    for (const n of Object.values(groups)) assert.equal(typeof n, "number");
  });
}
