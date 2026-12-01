import './styles/main.css';
import { getLang, setLang, t, type Lang } from './i18n';
import { renderApp, themeButtonLabel, themeButtonInner, SECTION_IDS } from './render';
import { followSystemTheme, getTheme, setTheme } from './utils/theme';
import { email } from './data/profile';
import { ui } from './data/ui';

const root = document.getElementById('app');
let sectionObserver: IntersectionObserver | null = null;

function updateDocumentMeta(): void {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.title = t(ui.meta.title);
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(ui.meta.description));
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'vi' ? 'vi_VN' : 'en_US');
}

/** Highlight the nav item for the section currently in view. */
function watchSections(): void {
  sectionObserver?.disconnect();
  const links = new Map(
    Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]')).map(a => [a.dataset.nav, a])
  );
  const visible = new Set<string>();

  sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        const id = (entry.target as HTMLElement).dataset.section ?? '';
        if (entry.isIntersecting) visible.add(id);
        else visible.delete(id);
      });
      const current = SECTION_IDS.find(id => visible.has(id));
      if (!current) return;
      links.forEach((a, id) => {
        if (id === current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    },
    // A section counts as "current" while it crosses the upper part of the screen.
    { rootMargin: '-20% 0px -60% 0px' }
  );

  document.querySelectorAll('[data-section]').forEach(s => sectionObserver?.observe(s));
}

function render(): void {
  if (!root) return;
  root.innerHTML = renderApp();
  updateDocumentMeta();
  watchSections();
}

function refreshThemeButton(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-action="theme"]');
  if (!button) return;
  button.innerHTML = themeButtonInner();
  button.setAttribute('aria-label', themeButtonLabel());
}

/**
 * Switching language changes the height of almost every block, so keep the
 * block the visitor is reading at the same place on screen.
 */
function switchLanguage(lang: Lang): void {
  if (lang === getLang()) return;

  let anchorId: string | null = null;
  let anchorTop = 0;
  document.querySelectorAll<HTMLElement>('[data-anchor]').forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top <= 1) {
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
    await navigator.clipboard.writeText(email);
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

/** Swap the footer note for an error message (or back). */
function showFormError(form: HTMLFormElement, message: string | null): void {
  const error = form.querySelector<HTMLElement>('[data-form-error]');
  const note = form.querySelector<HTMLElement>('[data-form-note]');
  if (error) {
    error.textContent = message ?? '';
    error.hidden = !message;
  }
  if (note) note.hidden = Boolean(message);
}

// Clear a field's error as soon as the visitor edits it.
document.addEventListener('input', event => {
  const el = event.target as HTMLElement;
  if (!el.matches('[data-contact-form] [aria-invalid]')) return;
  el.removeAttribute('aria-invalid');
  const form = el.closest<HTMLFormElement>('form');
  if (form && !form.querySelector('[aria-invalid]')) showFormError(form, null);
});

/** The form has no backend: it opens the visitor's email app with the note filled in. */
function submitContactForm(form: HTMLFormElement): void {
  const data = new FormData(form);
  const field = (key: string) => String(data.get(key) ?? '').trim();
  const name = field('name');
  const company = field('company');
  const topic = field('topic');
  const message = field('message');

  // Check in display order so the message points at the first problem.
  const problems: Array<[string, string]> = [];
  if (!name) problems.push(['name', t(ui.contact.errorName)]);
  if (!message) problems.push(['message', t(ui.contact.errorMessage)]);

  form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
  if (problems.length) {
    problems.forEach(([key]) => form.querySelector(`[name="${key}"]`)?.setAttribute('aria-invalid', 'true'));
    showFormError(form, problems[0][1]);
    form.querySelector<HTMLElement>(`[name="${problems[0][0]}"]`)?.focus();
    return;
  }
  showFormError(form, null);

  // The visitor sends from their own mail app, so their address is already on the email.
  const subject = `[${topic}] ${name}${company ? ` · ${company}` : ''}`;
  const body = `${message}\n\n— ${[name, company].filter(Boolean).join(' · ')}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

document.addEventListener('submit', event => {
  const form = (event.target as HTMLElement).closest<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  event.preventDefault();
  submitContactForm(form);
});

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

// A soft light that follows the pointer on large screens (CSS turns it off elsewhere).
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
document.addEventListener(
  'pointermove',
  event => {
    if (!finePointer.matches) return;
    document.documentElement.style.setProperty('--spot-x', `${event.clientX}px`);
    document.documentElement.style.setProperty('--spot-y', `${event.clientY}px`);
  },
  { passive: true }
);

followSystemTheme(refreshThemeButton);
render();
