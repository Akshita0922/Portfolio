# Development guide

## Stack
- Next.js 16 (App Router) with `output: "export"` — the site is fully static, no server.
- React 19, Tailwind CSS 4, shadcn-style UI components (`src/components/ui`), `motion` for animation, `next-themes` for dark/light.
- Deployed to GitHub Pages by `.github/workflows/pages.yml`.

> This Next.js version has breaking changes from older releases. Before changing framework-level code, read the guides in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Setup
```
npm install
npm run dev       # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build     # writes the static site to ./out
```
Use Node 22. Copy `.env.example` to `.env.local` if you want to test the base path or form endpoint locally.

## Where things live
| Path | What it is |
|---|---|
| `src/portfolio.ts` | **All content**: name, contact, experience, skills, projects, nav. Edit this for almost every change. |
| `src/app/page.tsx` | Home page: hero, about, experience, featured projects, contact |
| `src/app/projects/` | Project list and `[slug]` case-study pages (generated from `projects` in `portfolio.ts`) |
| `src/app/resume/page.tsx` | Resume as plain HTML text (ATS/crawler friendly) + PDF download |
| `src/app/layout.tsx` | Site-wide metadata, Open Graph, fonts, JSON-LD |
| `src/components/json-ld.tsx` | `Person` structured data |
| `src/app/sitemap.ts`, `robots.ts`, `llms.txt/route.ts` | SEO files, generated at build time |
| `src/components/home/` | Home page sections; `contact.tsx` is the contact form |
| `src/app/globals.css` | Colours and theme tokens (`--brand-1/2/3`, `--primary`) |
| `public/` | Resume PDF, `og.png` (social preview), `icon.png` (favicon) |

## Common tasks
**Add or edit a project** — add an object to `allProjects` in `src/portfolio.ts`. Give it a unique `slug`. It gets a page, a sitemap entry and an `llms.txt` line automatically. Any project containing the text `TODO` stays hidden.

**Update the resume** — replace `public/akshita-gupta-resume.pdf`, then update `experience`, `education` and `skillRows` in `portfolio.ts` so the HTML resume matches. Keep the PDF single-column with real text for ATS parsers.

**Add a photo** — put a square JPG in `public/` and set `site.photo` to its path.

**Change colours** — edit the `--brand-*` and `--primary` values in `globals.css`.

**Update the social preview (`og.png`) or favicon** — they are plain PNGs in `public/` (1200×630 and 64×64). Replace the files.

**Contact form** — static sites have no backend. Set `NEXT_PUBLIC_FORM_ENDPOINT` (GitHub repo variable `FORM_ENDPOINT`) to a Formspree or Web3Forms URL. Without it the form opens a pre-filled email.

## Deployment
Push to `main`; the workflow lints, builds and publishes to GitHub Pages.

| Setting | Project site (default) | Custom domain |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://akshita0922.github.io/Portfolio` | `SITE_URL` repo variable, e.g. `https://akshitagupta.dev` |
| `NEXT_PUBLIC_BASE_PATH` | `/Portfolio` | empty (automatic when `SITE_URL` is set) |

One-time: repo Settings → Pages → Source: **GitHub Actions**.

## Gotchas
- Every plain `<a href>` or `<img src>` to a file in `public/` must be prefixed with `basePath` (exported from `portfolio.ts`); `next/link` does this for you.
- Metadata routes (`sitemap`, `robots`, `manifest`, `llms.txt`) need `export const dynamic = "force-static"` because of static export.
- `npm install` is used in CI instead of `npm ci` because a lockfile created on Windows can miss Linux-only optional packages.
- Project canonical URLs end with `/` (`trailingSlash: true`).
