# Nguyễn Đức Đạt: portfolio

A single-page portfolio in English and Vietnamese. It is plain TypeScript and CSS built with Vite, with no UI framework and no backend.

Live: https://doubled1302.github.io/my-portfolio/

## Run locally

Requires Node.js 20 or newer.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run build     # type-check, then build into dist/
npm run preview   # serve dist/
```

## Editing content

All text lives in `src/data/`. Every visible string has an `en` and a `vi` version.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, about text, the three facts, and contact channels. Phone, Zalo and LinkedIn are listed but stay hidden until you fill in their `href`. |
| `projects.ts` | The projects shown on the page, with screenshots from `public/images/projects/`. Only finished work with a live site or public releases is listed. |
| `skills.ts` | Skill groups and the projects each group was used in |
| `background.ts` | Education and other experience |
| `ui.ts` | Navigation, buttons, section titles, page title and description |

The download counts in `profile.ts` and `projects.ts` come from GitHub Releases. Update them when they change.

Language order: the `?lang=` URL parameter wins, then the visitor's last choice, then the browser language. Theme follows the system until the visitor picks one.

## Other files

- `public/CV_Nguyen_Duc_Dat.pdf`: the CV linked from the page. `npm run build:cv` rebuilds it from `scripts/cv-template.html`.
- `public/images/og-preview.png`: the preview image shown when the link is shared. `npm run build:og` rebuilds it from `scripts/og-image.html` (needs Edge or Chrome).

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. In the repository settings, go to **Pages → Build and deployment → Source** and choose **GitHub Actions**.

`vite.config.ts` uses `base: './'`, so the same build also works at a domain root (Vercel, Netlify).
