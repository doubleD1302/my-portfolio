export type Lang = 'en' | 'vi';
export type Text = { en: string; vi: string };

const STORAGE_KEY = 'portfolio_lang';

function readStored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function detectLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'vi') return fromUrl;

  const stored = readStored();
  if (stored === 'en' || stored === 'vi') return stored;

  return navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en';
}

let current: Lang = detectLang();

export const getLang = (): Lang => current;

export function setLang(lang: Lang): void {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage can be blocked (private mode); the choice still applies to this visit.
  }

  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}

/** Pick the string for the current language. */
export const t = (text: Text): string => text[current];
