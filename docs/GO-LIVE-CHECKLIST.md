# Go-live checklist (for Akshita)

Hi Akshita — your portfolio is ready. These steps put it online and help recruiters find it. Most take under 5 minutes.

## 1. Publish it
- [ ] Push the code to `Akshita0922/Portfolio` (branch `main`).
- [ ] In the repo go to **Settings → Pages → Source** and choose **GitHub Actions**.
- [ ] Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green.
- [ ] Visit https://akshita0922.github.io/Portfolio/ and click through Home, Projects, Resume and Contact.

## 2. Make it yours
- [ ] Check every line in `src/portfolio.ts` is correct and current (job titles, dates, "open to roles" line).
- [ ] Add a clear square photo to `public/` and set `site.photo`.
- [ ] Confirm the Bank Management System link (`RevatureBankProject1`) is the project you mean.
- [ ] Set up the contact form: create a free form at Formspree or Web3Forms, then add its URL as the repo variable `FORM_ENDPOINT` (Settings → Secrets and variables → Actions → Variables) and re-run the deploy.

## 3. Get found by recruiters
- [ ] **LinkedIn:** Contact info → Website → add the portfolio URL. Add it to your Featured section too.
- [ ] **GitHub:** put the URL in your profile "Website" field and bio, and link it from your profile README.
- [ ] **Google Search Console:** go to search.google.com/search-console, add the site, verify it, then submit `sitemap.xml`. Use "URL inspection → Request indexing" on the home page.
- [ ] **Name consistency:** use "Akshita Gupta" exactly the same on LinkedIn, GitHub, the resume and the site.
- [ ] **Resume:** upload the same PDF to Naukri, LinkedIn and job portals — the file on the site (`public/akshita-gupta-resume.pdf`) is ATS-friendly.
- [ ] Share the link in your email signature and on your resume header.

## 4. Optional but recommended
- [ ] Buy a short domain (for example `akshitagupta.dev`). Add it in Settings → Pages, then set the repo variable `SITE_URL` to it. Search engines treat a root domain better than a `/Portfolio` subpath.
- [ ] Add 2–3 LinkedIn recommendations to `testimonials` in `portfolio.ts`.
- [ ] Add one case study a quarter as you finish new work.

## 5. Check in after two weeks
- Search for "Akshita Gupta" on Google and look for the site.
- In Search Console, see which searches show your pages.
