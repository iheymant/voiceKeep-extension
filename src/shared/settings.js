import { STORAGE_KEYS } from "./constants.js";
import * as storage from "./storage.js";
import { BASE_SCHEMA } from "../core/settings-schema.js";
import {
  defaultsOf,
  resolveSettings,
  applyPatch,
  mergeNested,
} from "../core/settings-core.js";

export const DEFAULT_SETTINGS = Object.freeze(defaultsOf(BASE_SCHEMA));

const warned = new Set();
const warnOnce = (key, raw) => {
  if (warned.has(key)) return;
  warned.add(key);
  console.warn(`[VoiceKeep] ignoring invalid value for setting "${key}":`, raw);
};

export async function getSettings(schema = BASE_SCHEMA) {
  try {
    return resolveSettings(
      schema,
      await storage.get(STORAGE_KEYS.SETTINGS, {}),
      warnOnce,
    );
  } catch (err) {
    console.error("[VoiceKeep] could not read settings, using defaults", err);
    return resolveSettings(schema, {});
  }
}

export async function updateSettings(patch, schema = BASE_SCHEMA) {
  const stored = await storage.get(STORAGE_KEYS.SETTINGS, {});
  await storage.set(STORAGE_KEYS.SETTINGS, applyPatch(schema, stored, patch));
}

export async function mergeSettings(partial) {
  const stored = await storage.get(STORAGE_KEYS.SETTINGS, {});
  await storage.set(STORAGE_KEYS.SETTINGS, mergeNested(stored, partial));
}

export const resetSettings = () => storage.remove(STORAGE_KEYS.SETTINGS);

export async function getOverrides() {
  return storage.get(STORAGE_KEYS.SETTINGS, {});
}

export async function replaceOverrides(overrides) {
  await storage.set(STORAGE_KEYS.SETTINGS, overrides);
}

export function onSettingsChanged(cb, schema = BASE_SCHEMA) {
  return storage.onChanged((changes) => {
    if (STORAGE_KEYS.SETTINGS in changes) {
      cb(
        resolveSettings(
          schema,
          changes[STORAGE_KEYS.SETTINGS].newValue ?? {},
          warnOnce,
        ),
      );
    }
  });
}
