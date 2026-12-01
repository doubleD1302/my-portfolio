import { getLang, t } from './i18n';
import { icons } from './icons';
import { escapeHtml as e } from './utils/dom';
import { getTheme } from './utils/theme';
import { profile, facts } from './data/profile';
import { featuredProjects, sideProjects, type FeaturedProject, type ProjectLink } from './data/projects';
import { skillGroups } from './data/skills';
import { background } from './data/background';
import { ui } from './data/ui';

/** Link that opens in a new tab, with a hint for screen readers. */
function externalLink(href: string, content: string, className = ''): string {
  const cls = className ? ` class="${className}"` : '';
  return `<a${cls} href="${e(href)}" target="_blank" rel="noopener noreferrer">${content}<span class="visually-hidden"> ${e(t(ui.newTab))}</span></a>`;
}

function themeButtonLabel(): string {
  return getTheme() === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark);
}

export function themeButtonInner(): string {
  return getTheme() === 'dark' ? icons.sun(18) : icons.moon(18);
}

function header(): string {
  const lang = getLang();
  const navItems: Array<[string, string]> = [
    ['work', t(ui.nav.work)],
    ['skills', t(ui.nav.skills)],
    ['background', t(ui.nav.background)],
    ['contact', t(ui.nav.contact)]
  ];

  return `
    <header class="site-header" data-header>
      <div class="container header-inner">
        <a class="brand" href="#top">${e(profile.name)}</a>
        <nav class="site-nav" aria-label="${e(t(ui.nav.label))}">
          <ul>
            ${navItems.map(([id, label]) => `<li><a href="#${id}">${e(label)}</a></li>`).join('')}
          </ul>
        </nav>
        <div class="header-actions">
          <div class="lang-switch" role="group" aria-label="${e(t(ui.language))}">
            <button type="button" data-lang="en" lang="en" aria-pressed="${lang === 'en'}">EN</button>
            <button type="button" data-lang="vi" lang="vi" aria-pressed="${lang === 'vi'}">VI</button>
          </div>
          <button type="button" class="icon-button" data-action="theme" aria-label="${e(themeButtonLabel())}">${themeButtonInner()}</button>
          <a class="button button-small" href="${e(profile.cvUrl)}" download>${icons.download(14)}<span>${e(t(ui.cv))}</span></a>
        </div>
      </div>
    </header>`;
}

function hero(): string {
  return `
    <section class="hero" id="top" data-anchor="top" aria-labelledby="hero-name">
      <div class="container hero-inner">
        <div class="hero-text">
          <p class="hero-status"><span class="status-dot" aria-hidden="true"></span>${e(t(profile.status))} · ${e(t(profile.location))}</p>
          <h1 id="hero-name">${e(profile.name)}</h1>
          <p class="hero-role">${e(t(profile.role))}</p>
          <p class="hero-intro">${e(t(profile.intro))}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#work"><span>${e(t(ui.hero.seeWork))}</span>${icons.arrowDown(16)}</a>
            <a class="button" href="${e(profile.cvUrl)}" download>${icons.download(16)}<span>${e(t(ui.hero.downloadCv))}</span></a>
            ${externalLink(profile.github, `${icons.github(16)}<span>GitHub</span>`, 'button button-quiet')}
          </div>
        </div>
        <img class="hero-photo" src="${e(profile.avatarUrl)}" width="354" height="472" alt="${e(t(ui.hero.photoAlt))}" />
      </div>
      <div class="container">
        <ul class="facts">
          ${facts
            .map(f => `<li><span class="fact-value">${e(f.value)}</span><span class="fact-label">${e(t(f.label))}</span></li>`)
            .join('')}
        </ul>
      </div>
    </section>`;
}

function section(id: string, title: string, intro: string | null, body: string): string {
  return `
    <section class="section" id="${id}" data-anchor="${id}" aria-labelledby="${id}-title">
      <div class="container section-inner">
        <header class="section-head">
          <h2 id="${id}-title">${e(title)}</h2>
          ${intro ? `<p>${e(intro)}</p>` : ''}
        </header>
        <div class="section-body">${body}</div>
      </div>
    </section>`;
}

function projectLink(link: ProjectLink): string {
  const label = link.label ? t(link.label) : link.kind === 'live' ? t(ui.work.live) : t(ui.work.source);
  const icon = link.kind === 'source' ? icons.github(14) : icons.arrowUpRight(14);
  return externalLink(link.url, `${icon}<span>${e(label)}</span>`, `project-link project-link-${link.kind}`);
}

function featured(project: FeaturedProject): string {
  return `
    <article class="project" id="project-${project.id}" data-anchor="project-${project.id}" aria-labelledby="project-${project.id}-title">
      <div class="project-head">
        <h3 id="project-${project.id}-title">${e(project.name)}</h3>
        <p class="project-tagline">${e(t(project.tagline))}</p>
      </div>
      <p class="project-meta">${e(project.year)} · ${e(t(project.context))}</p>
      <p class="project-summary">${e(t(project.summary))}</p>
      <ul class="project-points">
        ${project.points.map(p => `<li>${e(t(p))}</li>`).join('')}
      </ul>
      <ul class="tags" aria-label="Stack">
        ${project.stack.map(s => `<li>${e(s)}</li>`).join('')}
      </ul>
      <div class="project-links">${project.links.map(projectLink).join('')}</div>
    </article>`;
}

function workSection(): string {
  return section('work', t(ui.work.title), t(ui.work.intro), featuredProjects.map(featured).join(''));
}

function moreSection(): string {
  const items = sideProjects
    .map(
      p => `
      <li class="side-item">
        <h3>${externalLink(p.url, `${e(p.name)}${icons.arrowUpRight(14)}`)}</h3>
        <p>${e(t(p.description))}</p>
        <p class="side-stack">${p.stack.map(e).join(' · ')}</p>
      </li>`
    )
    .join('');

  const body = `
    <ul class="side-list">${items}</ul>
    <p class="more-link">${externalLink(profile.github + '?tab=repositories', `<span>${e(t(ui.more.all))}</span>${icons.arrowUpRight(14)}`)}</p>`;

  return section('more', t(ui.more.title), t(ui.more.intro), body);
}

function skillsSection(): string {
  const rows = skillGroups
    .map(
      g => `
      <div class="skill-row">
        <dt>${e(t(g.title))}</dt>
        <dd>
          <ul class="tags">${g.items.map(i => `<li>${e(i)}</li>`).join('')}</ul>
          <p class="used-in">${e(t(ui.skills.usedIn))}: ${g.usedIn.map(e).join(', ')}</p>
        </dd>
      </div>`
    )
    .join('');

  return section('skills', t(ui.skills.title), t(ui.skills.intro), `<dl class="skills">${rows}</dl>`);
}

function backgroundSection(): string {
  const items = background
    .map(
      b => `
      <li class="timeline-item">
        <p class="timeline-period">${e(t(b.period))}</p>
        <div>
          <h3>${e(t(b.title))}</h3>
          <p class="timeline-place">${e(t(b.place))}</p>
          <p>${e(t(b.description))}</p>
        </div>
      </li>`
    )
    .join('');

  return section('background', t(ui.background.title), null, `<ol class="timeline">${items}</ol>`);
}

function contactSection(): string {
  const body = `
    <p class="contact-text">${e(t(ui.contact.text))}</p>
    <div class="contact-email">
      <a class="email-link" href="mailto:${e(profile.email)}">${e(profile.email)}</a>
      <button type="button" class="button button-small" data-action="copy-email" aria-label="${e(t(ui.contact.copyLabel))}">
        ${icons.copy(14)}<span data-copy-text>${e(t(ui.contact.copy))}</span>
      </button>
      <span class="visually-hidden" aria-live="polite" data-copy-status></span>
    </div>
    <ul class="contact-links">
      <li>${externalLink(profile.github, `${icons.github(16)}<span>github.com/${e(profile.githubHandle)}</span>`)}</li>
      <li>${externalLink(profile.facebook, `${icons.facebook(16)}<span>Facebook</span>`)}</li>
      <li><a href="${e(profile.cvUrl)}" download>${icons.download(16)}<span>${e(t(ui.hero.downloadCv))} (PDF)</span></a></li>
    </ul>`;

  return section('contact', t(ui.contact.title), null, body);
}

function footer(): string {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© ${year} ${e(profile.name)}</p>
        <p>${e(t(ui.footer.built))} ${externalLink(profile.sourceUrl, e(t(ui.footer.source)))}</p>
      </div>
    </footer>`;
}

export function renderApp(): string {
  return `
    <a class="skip-link" href="#main">${e(t(ui.skipLink))}</a>
    ${header()}
    <main id="main" tabindex="-1">
      ${hero()}
      ${workSection()}
      ${moreSection()}
      ${skillsSection()}
      ${backgroundSection()}
      ${contactSection()}
    </main>
    ${footer()}`;
}

export function themeButtonAriaLabel(): string {
  return themeButtonLabel();
}
