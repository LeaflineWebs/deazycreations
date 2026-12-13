# Deazy Creations website

Static site for Deazy Creations, a small 3D printing studio. No build step: plain HTML, CSS and JS.

Live: https://leaflinewebs.github.io/deazycreations/

## Files
- `index.html`: all pages (Home, Gallery, Find prints, Feedback, category pages, PLA colors). Navigation uses `#hash` links.
- `assets/css/style.css`: design. Colors and fonts are the variables at the top (`--ink`, `--bone`, `--heat`, ...).
- `assets/js/main.js`: behavior. **Edit the lists at the top of this file:**
  - `GALLERY`: add a print. Drop photos into `assets/img/` (WebP or JPG, around 1000 px) and add a line.
  - `COLORS`: PLA colors page (`status: 'now'` or `'soon'`).
  - `FORM_EMAIL`: where quote, feedback and recommendation forms are sent (via formsubmit.co).
- `assets/logo.svg`: logo mark (also the favicon). `assets/img/og.jpg`: social share preview.

## Forms
Forms post to FormSubmit, which emails `deazycreations@gmail.com`. The first submission from a new domain sends an activation email to that inbox: click it once. Add a Gmail filter for `submissions@formsubmit.co` so it is never marked spam.

## Deploy
Push to `main`; GitHub Pages serves the repository root. Also works as-is on Cloudflare Pages (upload this folder).
