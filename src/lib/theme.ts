export const themes = ["system", "light", "dark"] as const;
export type Theme = (typeof themes)[number];

const STORAGE_KEY = "theme";

/**
 * Runs inline in <head> so the prerendered page never paints in the wrong theme.
 * Keep in sync with applyTheme().
 */
export const themeInitScript = `(function(){var t;try{t=localStorage.getItem("${STORAGE_KEY}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))})()`;

const listeners = new Set<() => void>();
let current: Theme | undefined;

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : "system";
  } catch {
    return "system";
  }
}

function systemQuery() {
  return window.matchMedia("(prefers-color-scheme: dark)");
}

function applyTheme() {
  const theme = getTheme();
  document.documentElement.classList.toggle(
    "dark",
    theme === "dark" || (theme === "system" && systemQuery().matches),
  );
}

export function getTheme(): Theme {
  return (current ??= readStoredTheme());
}

export function setTheme(theme: Theme) {
  current = theme;
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage is blocked: the choice still applies until the page is closed.
  }
  applyTheme();
  listeners.forEach((listener) => listener());
}

/** Follows OS changes and choices made in other tabs while subscribed. */
export function subscribeTheme(listener: () => void) {
  const query = systemQuery();
  const onStorage = (event: StorageEvent) => {
    // key is null when another tab clears all storage.
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    current = readStoredTheme();
    applyTheme();
    listener();
  };
  listeners.add(listener);
  query.addEventListener("change", applyTheme);
  window.addEventListener("storage", onStorage);
  applyTheme();
  return () => {
    listeners.delete(listener);
    query.removeEventListener("change", applyTheme);
    window.removeEventListener("storage", onStorage);
  };
}
