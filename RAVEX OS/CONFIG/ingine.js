
export function applyTheme(theme) {
  const root = document.documentElement;

  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--bg", theme.bg);
  root.style.setProperty("--panel", theme.panel);
  root.style.setProperty("--text", theme.text);
  root.style.setProperty("--muted", theme.muted);

  const previewName = document.getElementById("previewName");

  if (previewName) {
    previewName.textContent = theme.name;
  }
}
