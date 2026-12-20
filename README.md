# Akshita Gupta — Portfolio

Static, SEO- and ATS-friendly portfolio built with Next.js (static export), Tailwind CSS and shadcn-style components.

## Edit content
Everything lives in `src/portfolio.ts` (name, contact, experience, projects, skills). Replace `public/akshita-gupta-resume.pdf` to update the downloadable resume.
To show a photo, add a square image to `public/` and set `site.photo` (for example `"/akshita-gupta.jpg"`).

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy to GitHub Pages
1. Push to `main`. In the repo: Settings → Pages → Source: **GitHub Actions**.
2. The workflow `.github/workflows/pages.yml` builds and publishes to `https://akshita0922.github.io/Portfolio/`.
3. Custom domain (recommended for SEO): add the repository variable `SITE_URL` (for example `https://akshitagupta.dev`) and the base path is dropped automatically. Then set the domain in Settings → Pages.
4. Contact form: create a free Formspree (or Web3Forms) form and add its URL as the repository variable `FORM_ENDPOINT`. Without it the form opens the visitor's mail app.

## After going live
- Add the site in Google Search Console and submit `sitemap.xml`.
- Put the site URL on LinkedIn (Contact info → Website) and in the GitHub profile.
- Update the profile README/bio on GitHub to link here.

## Docs
- [Development guide](docs/DEVELOPMENT.md)
- [Go-live checklist](docs/GO-LIVE-CHECKLIST.md)
