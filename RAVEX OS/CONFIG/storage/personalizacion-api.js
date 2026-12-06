
import { loadSettings, saveSettings } from "./storage/settings.js";

export const PersonalizationAPI = {
  getSettings() {
    return loadSettings();
  },

  updateSettings(changes) {
    const current = loadSettings();

    const updated = {
      ...current,
      ...changes,
      desktop: {
        ...current.desktop,
        ...(changes.desktop || {})
      },
      windows: {
        ...current.windows,
        ...(changes.windows || {})
      }
    };

    saveSettings(updated);

    return updated;
  },

  resetSettings() {
    localStorage.removeItem(
      "ravex.personalize.settings.v1"
    );

    return loadSettings();
  }
};
