# Fletcher-Jones Psychology website

Small static website for Fletcher-Jones Psychology, the private clinical psychology practice of Kathryn Walsh.

- Live: https://fletcherjonespsychology.co.uk/ (also https://olifj1.github.io/fletcherjonespsychology/)
- Contact email: kathryn@fletcherjonespsychology.co.uk
- Full site built from Kathryn's supplied text (Nov 2026); launched 5 Dec 2026 and visible to search engines. See TASKS.md.
- HCPC registration: PYL34865 (shown in the footer, linked to the HCPC register).

## Layout

All site files live in the repo root:

- `index.html` (Home), `about.html`, `therapy.html`, `supervision.html`, `workshops.html`, `fees.html`, `contact.html` — one page per menu item. Header, menu and footer are repeated in each file: change all seven together.
- `style.css` — all styling
- `app.js` — header scroll state, mobile menu, scroll reveals, footer year. Reveals: an inline `<head>` script adds `reveal-on` (and removes it after 3 s if app.js never runs); app.js shows everything after 2.5 s regardless. Keep both safety nets.
- `sw.js` — retired service worker; it only clears old caches and unregisters itself (no page reload). Keep it until there's no chance of old visitors returning (well into 2027), then delete it.
- `icon-192.png`, `icon-512.png` — favicon / touch icon (FJ monogram on cream). Linked with `?v=2`; bump it if they change again.
- `CNAME` — custom domain. **Never remove or change.**
- `assets/` — images. `logo.png` is the FJ monogram in brand green (#47665a) on transparent, made from the owner's black-on-white original. `monogram-large.png` is the big faint version used on the home page. `kathryn.jpg` (About), `waiting-room.jpg` and `therapy-room.jpg` (Therapy) — resized, metadata stripped; strip metadata (e.g. phone location) from any new photo.

## Working method

- Plain HTML/CSS/JS. No frameworks, npm or build step. GitHub Pages serves `main`; a merge goes live in about a minute.
- Use relative paths (`./style.css`) so the site works on both the custom domain and the github.io subpath.
- Claude works on its own branch, commits with clear messages and pushes. It opens a pull request into `main` only when asked. The owner reviews and merges from a phone.
- After a merge, start the next change from the updated `main`. If a PR is still open, add commits to it and update its description.
- Keep TASKS.md (remove finished items) and CHANGELOG.md (one line per change) up to date in the same PR as the work.
- Test before pushing: serve locally with `python3 -m http.server`, check pages in a headless browser for broken links, missing images and console errors, then tell the owner what to check on their phone.
- `style.css` and `app.js` are linked with `?v=7`; bump the number when they change so phones fetch the new version.
- Images go in `assets/`, sized sensibly for the web. If a changed image doesn't update live, add a version to its URL (`photo.jpg?v=2`).
- UK English. Small, focused changes, one topic per PR.

## Rules

- This is a clinical practice site. Don't invent qualifications, registrations, specialisms, testimonials or clinical claims — use only wording Kathryn has supplied or approved.
- The repo is public: never commit patient information, contact submissions, credentials or anything confidential.
- Contact is by email buttons (`mailto:`), by the owner's choice. The address is kathryn@fletcherjonespsychology.co.uk (not kathryn.walsh@).
- No contact or intake forms that collect personal or clinical details; contact is by email link unless the owner decides otherwise (would need a UK GDPR review).
- The site is live and indexable. `robots.txt` and `sitemap.xml` list the pages — add any new page to `sitemap.xml`.
- A draft privacy notice is with Kathryn (a Claude Doc); only add it to the site once she has confirmed the bracketed items.
- DNS and email are with IONOS; site changes never involve the mail DNS records.
- Not the same project as the owner's game / Learning Play app — keep them separate.
