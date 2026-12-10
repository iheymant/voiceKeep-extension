// Minimal in-memory chrome.storage (local + session) so shared/ code runs under node:test.
import { EventEmitter } from "node:events";

function area(name, bus) {
  const data = new Map();
  return {
    data,
    async get(keys) {
      if (keys === null || keys === undefined) return Object.fromEntries(data);
      const list = Array.isArray(keys) ? keys : typeof keys === "string" ? [keys] : Object.keys(keys);
      return Object.fromEntries(list.filter((k) => data.has(k)).map((k) => [k, structuredClone(data.get(k))]));
    },
    async set(entries) {
      const changes = {};
      for (const [k, v] of Object.entries(entries)) {
        changes[k] = { oldValue: data.get(k), newValue: structuredClone(v) };
        data.set(k, structuredClone(v));
      }
      bus.emit("changed", changes, name);
    },
    async remove(keys) {
      const changes = {};
      for (const k of [].concat(keys)) {
        if (data.has(k)) changes[k] = { oldValue: data.get(k) };
        data.delete(k);
      }
      bus.emit("changed", changes, name);
    },
    async getBytesInUse() {
      return JSON.stringify([...data]).length;
    },
  };
}

export function installFakeChrome() {
  const bus = new EventEmitter();
  const chrome = {
    runtime: { id: "test-extension", getManifest: () => ({ version: "0.3.0" }) },
    storage: {
      local: area("local", bus),
      session: area("session", bus),
      onChanged: {
        addListener: (cb) => bus.on("changed", cb),
        removeListener: (cb) => bus.off("changed", cb),
      },
    },
  };
  globalThis.chrome = chrome;
  return chrome;
}
