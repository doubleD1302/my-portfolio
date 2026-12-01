import './styles/main.css';
import { getLang, setLang, t, type Lang } from './i18n';
import { renderApp, themeButtonAriaLabel, themeButtonInner } from './render';
import { followSystemTheme, getTheme, setTheme } from './utils/theme';
import { profile } from './data/profile';
import { ui } from './data/ui';

const root = document.getElementById('app');

function updateDocumentMeta(): void {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t(ui.meta.title);
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(ui.meta.description));
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'vi' ? 'vi_VN' : 'en_US');
}

function render(): void {
  if (!root) return;
  root.innerHTML = renderApp();
  updateDocumentMeta();
  updateHeaderState();
}

function refreshThemeButton(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-action="theme"]');
  if (!button) return;
  button.innerHTML = themeButtonInner();
  button.setAttribute('aria-label', themeButtonAriaLabel());
}

/**
 * Switching language changes the height of almost every block, so keep the
 * block the visitor is reading at the same place on screen.
 */
function switchLanguage(lang: Lang): void {
  if (lang === getLang()) return;

  const headerHeight = document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 0;
  let anchorId: string | null = null;
  let anchorTop = 0;
  document.querySelectorAll<HTMLElement>('[data-anchor]').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top <= headerHeight + 1) {
      anchorId = el.dataset.anchor ?? null;
      anchorTop = top;
    }
  });

  setLang(lang);
  render();

  if (anchorId) {
    const el = document.querySelector<HTMLElement>(`[data-anchor="${anchorId}"]`);
    if (el) window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - anchorTop, behavior: 'instant' });
  }
  document.querySelector<HTMLButtonElement>(`[data-lang="${lang}"]`)?.focus();
}

let copyTimer: number | undefined;

async function copyEmail(button: HTMLButtonElement): Promise<void> {
  const label = button.querySelector('[data-copy-text]');
  const status = document.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(profile.email);
  } catch {
    // Clipboard access can be denied; the mailto link next to the button still works.
    return;
  }
  if (label) label.textContent = t(ui.contact.copied);
  if (status) status.textContent = t(ui.contact.copied);
  window.clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    if (label) label.textContent = t(ui.contact.copy);
    if (status) status.textContent = '';
  }, 2000);
}

function updateHeaderState(): void {
  document.querySelector('[data-header]')?.classList.toggle('is-scrolled', window.scrollY > 8);
}

document.addEventListener('click', event => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const langButton = target.closest<HTMLButtonElement>('[data-lang]');
  if (langButton) {
    switchLanguage(langButton.dataset.lang === 'vi' ? 'vi' : 'en');
    return;
  }

  const action = target.closest<HTMLElement>('[data-action]');
  if (action?.dataset.action === 'theme') {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
    refreshThemeButton();
  } else if (action?.dataset.action === 'copy-email') {
    void copyEmail(action as HTMLButtonElement);
  }
});

window.addEventListener('scroll', updateHeaderState, { passive: true });
followSystemTheme(refreshThemeButton);

render();
