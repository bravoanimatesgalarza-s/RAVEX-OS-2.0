
const STORAGE_KEY = "ravex.personalize.settings.v1";

export const defaultSettings = {
  version: "1.0",
  theme: "ravex-violet",
  wallpaper: "default",

  desktop: {
    iconSize: "medium",
    animations: true
  },

  windows: {
    roundedCorners: true,
    transparency: false,
    shadows: true
  }
};

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return structuredClone(defaultSettings);

    const parsed = JSON.parse(saved);

    return {
      ...defaultSettings,
      ...parsed,
      desktop: {
        ...defaultSettings.desktop,
        ...parsed.desktop
      },
      windows: {
        ...defaultSettings.windows,
        ...parsed.windows
      }
    };
  } catch (error) {
    console.error("Settings recovery:", error);
    return structuredClone(defaultSettings);
  }
}

export function saveSettings(settings) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(settings)
  );
}
