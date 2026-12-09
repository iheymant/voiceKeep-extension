import {
  getSettings,
  updateSettings,
  getOverrides,
  replaceOverrides,
  resetSettings,
  onSettingsChanged,
} from "../shared/settings.js";
import { FULL_SCHEMA } from "../shared/full-schema.js";
import { resolveSettings } from "../core/settings-core.js";
import { triggerDownload } from "../shared/utils/download.js";
import { initLogger } from "../shared/logger.js";
import { renderForm } from "./schema-form.js";
import { renderDataPanel } from "./data-panel.js";

const $ = (id) => document.getElementById(id);
let values;
const errors = {};
let showAdvanced = false;

function applyTheme(theme) {
  if (theme === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

const say = (text) => ($("message").textContent = text);

async function save(patch) {
  try {
    await updateSettings(patch, FULL_SCHEMA);
    say("Saved.");
  } catch (err) {
    console.error("[VoiceKeep][options] could not save settings:", err);
    say(`Couldn't save: ${err.message}.`);
  }
}

function draw() {
  $("form").replaceChildren(
    ...renderForm({
      schema: FULL_SCHEMA,
      values,
      showAdvanced,
      errors,
      onChange: (key, value) => {
        delete errors[key];
        save({ [key]: value });
      },
      onReset: (keys) => {
        keys.forEach((k) => delete errors[k]);
        save(
          Object.fromEntries(
            keys.map((k) => [k, FULL_SCHEMA.find((d) => d.key === k).default]),
          ),
        );
      },
      onInvalid: (def, message) => {
        errors[def.key] = message;
        draw();
      },
    }).filter(Boolean),
  );
}

async function drawData() {
  $("data").replaceChildren(await renderDataPanel({ onChanged: drawData }));
}

async function main() {
  await initLogger();
  values = await getSettings(FULL_SCHEMA);
  applyTheme(values.appearance.theme);
  draw();
  drawData();

  onSettingsChanged((next) => {
    values = next;
    applyTheme(next.appearance.theme);
    draw();
  }, FULL_SCHEMA);

  $("show-advanced").addEventListener("change", (e) => {
    showAdvanced = e.target.checked;
    draw();
  });

  $("export-settings").addEventListener("click", async () => {
    const blob = new Blob([JSON.stringify(await getOverrides(), null, 2)], {
      type: "application/json",
    });
    triggerDownload(blob, "VoiceKeep_settings.json");
  });

  $("import-settings").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (
        parsed === null ||
        typeof parsed !== "object" ||
        Array.isArray(parsed)
      )
        throw new Error("not a settings file");
      // Invalid values are replaced by defaults when read, so a bad file cannot break the extension.
      resolveSettings(FULL_SCHEMA, parsed);
      await replaceOverrides(parsed);
      say("Settings imported.");
    } catch (err) {
      say(`Couldn't import that file: ${err.message}.`);
    }
  });

  $("reset-all").addEventListener("click", async () => {
    await resetSettings();
    say("All settings are back to their defaults.");
  });
}

main().catch((err) => {
  console.error("[VoiceKeep][options] failed to start:", err);
  say(`Couldn't load settings: ${err.message}.`);
});
