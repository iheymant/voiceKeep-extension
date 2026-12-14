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
import { t, setLanguage, translatePage } from "../shared/i18n.js";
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
    say(t("options.saved"));
  } catch (err) {
    console.error("[VoiceKeep][options] could not save settings:", err);
    say(t("options.couldntSave", { reason: err.message }));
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
  setLanguage(values.appearance.language);
  translatePage();
  draw();
  drawData();

  onSettingsChanged((next) => {
    const languageChanged =
      next.appearance.language !== values.appearance.language;
    values = next;
    applyTheme(next.appearance.theme);
    if (languageChanged) {
      setLanguage(next.appearance.language);
      translatePage();
      drawData();
    }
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
        throw new Error(t("options.notSettingsFile"));
      // Invalid values are replaced by defaults when read, so a bad file cannot break the extension.
      resolveSettings(FULL_SCHEMA, parsed);
      await replaceOverrides(parsed);
      say(t("options.imported"));
    } catch (err) {
      say(t("options.couldntImport", { reason: err.message }));
    }
  });

  $("reset-all").addEventListener("click", async () => {
    await resetSettings();
    say(t("options.resetDone"));
  });
}

main().catch((err) => {
  console.error("[VoiceKeep][options] failed to start:", err);
  say(t("options.loadFailed", { reason: err.message }));
});
