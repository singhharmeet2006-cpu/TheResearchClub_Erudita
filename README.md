# Erudita website

A static one-page site for Erudita, the student psychology conference of the Research Club, Department of Psychology, CHRIST (Bannerghatta Road Campus, Bengaluru). Plain HTML, CSS and JavaScript: no build step.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `erudita`). Public repositories get Pages for free.
2. Upload everything in this folder to the repository's root, keeping the folder structure (`index.html` at the top, `assets/` beside it). On github.com: **Add file → Upload files**, drag the folder's contents in, then **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, the branch to `main` and the folder to `/ (root)`. Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/erudita/`.

The empty `.nojekyll` file tells GitHub to serve the files as they are. Keep it.

## Before you share it

- **Registration form:** it sends by email to `trc.psy.brc@christuniversity.in`, so it opens the visitor's email app. For a smoother sign-up: make a free form at a form service (Formspree, Getform or similar) and put its address in the form's `data-endpoint="..."` attribute; the page then posts to it and shows a confirmation.
- **Photographs:** every photo is a stand-in from Wikimedia Commons (credited in `credits.html`). Replace them with the club's own photos of past sessions, keeping the same file names in `assets/img/`, or change the paths in `index.html`.
- **Details not on the page yet:** dates, venue room, registration fee, abstract deadline and word limit, speakers, contact email. Add them to `index.html` when they are confirmed.
- **Social preview:** once you know the site's address, uncomment the `<link rel="canonical" ...>` line in the `<head>` of `index.html` and put the address in.

## Check it on your computer

Open a terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000. (Opening `index.html` straight from the folder can block its scripts.)
