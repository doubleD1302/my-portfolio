export type Theme = 'light' | 'dark';

// index.html sets data-theme before first paint using the same key, so there is no flash.
const STORAGE_KEY = 'portfolio_theme';

export const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

function hasStoredTheme(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark';
  } catch {
    return false;
  }
}

function apply(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121211' : '#f7f6f2');
}

export function setTheme(theme: Theme): void {
  apply(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore: the theme still applies for this visit.
  }
}

/** Follow the OS setting until the visitor picks a theme themselves. */
export function followSystemTheme(onChange: () => void): void {
  const query = window.matchMedia('(prefers-color-scheme: dark)');
  query.addEventListener('change', event => {
    if (hasStoredTheme()) return;
    apply(event.matches ? 'dark' : 'light');
    onChange();
  });
}
