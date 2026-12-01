import { getLang, t } from './i18n';
import { icons, type IconName } from './icons';
import { escapeHtml as e } from './utils/dom';
import { getTheme } from './utils/theme';
import { profile, facts, visibleChannels, email, type Channel } from './data/profile';
import { projects, smallProjects, type Project, type ProjectLink } from './data/projects';
import { skillGroups } from './data/skills';
import { background } from './data/background';
import { ui } from './data/ui';

export const SECTION_IDS = ['about', 'projects', 'skills', 'journey', 'contact'] as const;

/** Link that opens in a new tab, with a hint for screen readers. */
function ext(href: string, content: string, attrs = ''): string {
  return `<a href="${e(href)}" target="_blank" rel="noopener noreferrer"${attrs ? ' ' + attrs : ''}>${content}<span class="visually-hidden"> ${e(t(ui.newTab))}</span></a>`;
}

export function themeButtonLabel(): string {
  return getTheme() === 'dark' ? t(ui.themeToLight) : t(ui.themeToDark);
}

export function themeButtonInner(): string {
  return getTheme() === 'dark' ? icons.sun(17) : icons.moon(17);
}

const channelIcon = (id: Channel['id']): IconName =>
  ({ email: 'mail', phone: 'phone', linkedin: 'linkedin', github: 'github' } as const)[id];

function controls(): string {
  const lang = getLang();
  return `
    <div class="controls">
      <div class="lang-switch" role="group" aria-label="${e(t(ui.language))}">
        <button type="button" data-lang="en" lang="en" aria-pressed="${lang === 'en'}">EN</button>
        <button type="button" data-lang="vi" lang="vi" aria-pressed="${lang === 'vi'}">VI</button>
      </div>
      <button type="button" class="icon-button" data-action="theme" aria-label="${e(themeButtonLabel())}">${themeButtonInner()}</button>
    </div>`;
}

function sidebar(): string {
  const navLabels: Record<(typeof SECTION_IDS)[number], string> = {
    about: t(ui.nav.about),
    projects: t(ui.nav.projects),
    skills: t(ui.nav.skills),
    journey: t(ui.nav.journey),
    contact: t(ui.nav.contact)
  };

  const socials = visibleChannels()
    .map(c => {
      const icon = icons[channelIcon(c.id)](20);
      const label = `<span class="visually-hidden">${e(t(c.label))}</span>`;
      return c.href.startsWith('http')
        ? `<li>${ext(c.href, icon + label, `title="${e(t(c.label))}"`)}</li>`
        : `<li><a href="${e(c.href)}" title="${e(t(c.label))}">${icon}${label}</a></li>`;
    })
    .join('');

  return `
    <header class="sidebar">
      <div class="sidebar-top">
        <div class="identity">
          <img class="avatar" src="${e(profile.avatarUrl)}" width="354" height="472" alt="${e(t(ui.photoAlt))}" />
          <div>
            <p class="status"><span class="status-dot" aria-hidden="true"></span>${e(t(profile.status))}</p>
            <p class="location">${e(t(profile.location))}</p>
          </div>
        </div>
        <h1 class="name"><a href="#top">${e(profile.name)}</a></h1>
        <p class="role">${e(t(profile.role))}</p>
        <p class="tagline">${e(t(profile.tagline))}</p>
        <a class="ink-button resume-button" href="${e(profile.cvUrl)}" download>
          <span class="ink-button-main">${e(t(ui.downloadCv))}</span>
          <span class="ink-button-side">PDF · 52 KB${icons.download(14)}</span>
        </a>
        <nav class="section-nav" aria-label="${e(t(ui.nav.label))}">
          <ul>
            ${SECTION_IDS.map(
              id => `<li><a href="#${id}" data-nav="${id}"><span class="nav-line" aria-hidden="true"></span><span class="nav-text">${e(navLabels[id])}</span></a></li>`
            ).join('')}
          </ul>
        </nav>
      </div>
      <div class="sidebar-bottom">
        <ul class="socials" aria-label="${e(t(ui.socialLabel))}">${socials}</ul>
        ${controls()}
      </div>
    </header>`;
}

function sectionHead(id: string, title: string): string {
  return `<h2 class="section-title" id="${id}-title"><span>${e(title)}</span></h2>`;
}

function aboutSection(): string {
  return `
    <section class="section" id="about" data-section="about" data-anchor="about" aria-labelledby="about-title">
      ${sectionHead('about', t(ui.nav.about))}
      <div class="about-text">${profile.about.map(p => `<p>${e(t(p))}</p>`).join('')}</div>
      <dl class="spec">
        ${facts
          .map(
            f => `
          <div class="spec-row">
            <dt>${e(t(f.label))}</dt>
            <span class="spec-leader" aria-hidden="true"></span>
            <dd><strong>${e(t(f.value))}</strong>${f.note ? `<span>${e(t(f.note))}</span>` : ''}</dd>
          </div>`
          )
          .join('')}
      </dl>
    </section>`;
}

function linkLabel(link: ProjectLink): string {
  if (link.label) return t(link.label);
  return link.kind === 'live' ? t(ui.projects.live) : link.kind === 'source' ? t(ui.projects.source) : t(ui.projects.releases);
}

function projectMedia(p: Project): string {
  const primary = p.links[0];
  const media = p.media;
  const alt = e(t(media.alt));
  const img = (src: string, w: number, h: number, a = alt) =>
    `<img src="${e(src)}" width="${w}" height="${h}" alt="${a}" loading="lazy" decoding="async" />`;
  let inner: string;

  switch (media.kind) {
    case 'screen':
      inner = `
        <span class="window-bar" aria-hidden="true"><i></i><i></i><i></i><span>${e(new URL(primary.url).host)}</span></span>
        ${img(media.src, media.width, media.height)}`;
      break;
    case 'window':
      inner = `
        <span class="window-bar" aria-hidden="true"><i></i><i></i><i></i><span>${e(media.title)}</span></span>
        ${img(media.src, media.width, media.height)}`;
      break;
    case 'diagram':
      inner = `<span class="diagram">${img(media.src, media.width, media.height)}</span>`;
      break;
    case 'phones':
      inner = `<span class="phones">${media.srcs.map((src, i) => img(src, media.width, media.height, i === 0 ? alt : '')).join('')}</span>`;
      break;
    case 'appicon':
      inner = `
        <span class="appicon appicon-${media.theme}">
          ${img(media.src, 320, 320)}
          <span class="appicon-title">${e(media.title)}</span>
          <span class="appicon-platform">${e(media.platform)}</span>
          <span class="appicon-features">${media.features.map(f => `<span>${e(f)}</span>`).join('')}</span>
        </span>`;
      break;
  }

  return ext(primary.url, inner, `class="project-media project-media-${p.media.kind}" tabindex="-1" aria-hidden="true"`);
}

function projectCard(p: Project, index: number): string {
  const primary = p.links[0];
  return `
    <article class="project" id="project-${p.id}" data-anchor="project-${p.id}" aria-labelledby="project-${p.id}-title">
      ${projectMedia(p)}
      <div class="project-body">
        <p class="project-kicker"><span class="project-index">${String(index + 1).padStart(2, '0')}</span>${e(t(p.tagline))}</p>
        <div class="project-head">
          <h3 id="project-${p.id}-title">${ext(primary.url, `${e(p.name)}${icons.arrowUpRight(18)}`, 'class="project-title"')}</h3>
          ${p.metric ? `<span class="project-metric">${e(t(p.metric))}</span>` : ''}
        </div>
        <p class="project-context">${e(p.year)} · ${e(t(p.context))}</p>
        <p class="project-summary">${e(t(p.summary))}</p>
        <ul class="project-points">${p.points.map(pt => `<li>${e(t(pt))}</li>`).join('')}</ul>
        <ul class="pills" aria-label="Stack">${p.stack.map(s => `<li>${e(s)}</li>`).join('')}</ul>
        <div class="project-links">
          ${p.links
            .map(l => ext(l.url, `${l.kind === 'live' ? icons.arrowUpRight(15) : l.kind === 'source' ? icons.github(15) : icons.tag(15)}<span>${e(linkLabel(l))}</span>`, 'class="text-link"'))
            .join('')}
        </div>
      </div>
    </article>`;
}

function projectsSection(): string {
  return `
    <section class="section" id="projects" data-section="projects" data-anchor="projects" aria-labelledby="projects-title">
      ${sectionHead('projects', t(ui.nav.projects))}
      <div class="project-list">${projects.map(projectCard).join('')}</div>
      <h3 class="subsection-title">${e(t(ui.projects.otherTitle))}</h3>
      <ul class="small-projects">
        ${smallProjects
          .map(
            s => `
          <li class="small-project">
            <div class="small-project-head">
              <h4>${ext(s.url, `${e(s.name)}${icons.arrowUpRight(15)}`, 'class="small-project-title"')}</h4>
              <span class="small-project-kind">${e(t(s.kind))}</span>
            </div>
            <p>${e(t(s.description))}</p>
            <p class="small-project-stack">${s.stack.map(e).join(' · ')}</p>
          </li>`
          )
          .join('')}
      </ul>
      <p class="after-list">${ext('https://github.com/doubleD1302?tab=repositories', `<span>${e(t(ui.projects.more))}</span>${icons.arrowUpRight(15)}`, 'class="text-link"')}</p>
    </section>`;
}

function skillsSection(): string {
  return `
    <section class="section" id="skills" data-section="skills" data-anchor="skills" aria-labelledby="skills-title">
      ${sectionHead('skills', t(ui.nav.skills))}
      <dl class="skills">
        ${skillGroups
          .map(
            g => `
          <div class="skill-group">
            <dt>${e(t(g.title))}</dt>
            <dd>
              <ul class="pills pills-quiet">${g.items.map(i => `<li>${e(i)}</li>`).join('')}</ul>
              <p class="used-in">${e(t(ui.skills.usedIn))}: ${g.usedIn.map(e).join(', ')}</p>
            </dd>
          </div>`
          )
          .join('')}
      </dl>
    </section>`;
}

function journeySection(): string {
  return `
    <section class="section" id="journey" data-section="journey" data-anchor="journey" aria-labelledby="journey-title">
      ${sectionHead('journey', t(ui.nav.journey))}
      <ol class="timeline">
        ${background
          .map(
            b => `
          <li class="timeline-item">
            <p class="timeline-period">${e(t(b.period))}</p>
            <div>
              <h3>${e(t(b.title))}</h3>
              <p class="timeline-place">${e(t(b.place))}</p>
              <p class="timeline-text">${e(t(b.description))}</p>
            </div>
          </li>`
          )
          .join('')}
      </ol>
    </section>`;
}

function contactRow(c: Channel): string {
  let value: string;
  if (c.id === 'email') {
    value = `
      <a href="${e(c.href)}">${e(c.value)}</a>
      <button type="button" class="copy-text" data-action="copy-email" aria-label="${e(t(ui.contact.copyLabel))}">${icons.copy(13)}<span data-copy-text>${e(t(ui.contact.copy))}</span></button>
      <span class="visually-hidden" aria-live="polite" data-copy-status></span>`;
  } else if (c.href.startsWith('http')) {
    value = ext(c.href, `${e(c.value)}${icons.arrowUpRight(13)}`);
  } else {
    value = `<a href="${e(c.href)}">${e(c.value)}</a>`;
  }
  return `<div class="contact-row"><dt>${e(t(c.label))}</dt><dd>${value}</dd></div>`;
}

function composerField(label: string, forId: string, control: string): string {
  return `<div class="composer-field"><label for="${forId}">${e(label)}</label><div class="composer-control">${control}</div></div>`;
}

function contactSection(): string {
  const c = ui.contact;
  return `
    <section class="section" id="contact" data-section="contact" data-anchor="contact" aria-labelledby="contact-title">
      ${sectionHead('contact', t(ui.nav.contact))}
      <p class="contact-lead">${e(t(c.lead))}</p>
      <dl class="contact-list">${visibleChannels().map(contactRow).join('')}</dl>

      <form class="composer" data-contact-form novalidate aria-labelledby="composer-title">
        <div class="window-bar composer-bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span id="composer-title">${e(t(c.formTitle))}</span></div>
        <div class="composer-field composer-field-static"><span class="composer-label">${e(t(c.to))}</span><span class="composer-to">${e(email)}</span></div>
        ${composerField(
          t(c.from),
          'contact-name',
          `<input id="contact-name" name="name" type="text" autocomplete="name" required placeholder="${e(t(c.namePlaceholder))}" />
           <span class="composer-divider" aria-hidden="true"></span>
           <input id="contact-company" name="company" type="text" autocomplete="organization" aria-label="${e(t(c.company))}" placeholder="${e(t(c.companyPlaceholder))}" />`
        )}
        <div class="composer-field composer-topics" role="radiogroup" aria-labelledby="contact-topic-label">
          <span class="composer-label" id="contact-topic-label">${e(t(c.topic))}</span>
          <div class="composer-control topic-options">
            ${c.topics
              .map(
                (topic, i) => `
              <label class="topic">
                <input type="radio" name="topic" value="${e(t(topic))}"${i === 0 ? ' checked' : ''} />
                <span>${e(t(topic))}</span>
              </label>`
              )
              .join('')}
          </div>
        </div>
        <label class="visually-hidden" for="contact-message">${e(t(c.message))}</label>
        <textarea id="contact-message" class="composer-body" name="message" rows="6" required placeholder="${e(t(c.messagePlaceholder))}"></textarea>
        <div class="composer-footer">
          <p class="composer-note" data-form-note>${e(t(c.sendNote))}</p>
          <p class="composer-error" data-form-error role="alert" hidden></p>
          <button type="submit" class="ink-button">
            <span class="ink-button-main">${e(t(c.send))}</span>
            <span class="ink-button-side">${icons.arrowUpRight(14)}</span>
          </button>
        </div>
      </form>
    </section>`;
}

function footer(): string {
  return `
    <footer class="site-footer">
      <p>${e(t(ui.footer.built))} ${ext(profile.sourceUrl, e(t(ui.footer.source)), 'class="text-link"')}</p>
      <p>© ${new Date().getFullYear()} ${e(profile.name)}</p>
    </footer>`;
}

export function renderApp(): string {
  return `
    <a class="skip-link" href="#main">${e(t(ui.skipLink))}</a>
    <div class="spotlight" aria-hidden="true"></div>
    <div class="layout" id="top">
      ${sidebar()}
      <main id="main" class="content" tabindex="-1">
        ${aboutSection()}
        ${projectsSection()}
        ${skillsSection()}
        ${journeySection()}
        ${contactSection()}
        ${footer()}
      </main>
    </div>`;
}
