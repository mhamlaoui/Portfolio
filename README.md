# Portfolio — Ilias Hamlaoui

Live: **https://www.ilias-hamlaoui.com**

Terminal-style portfolio built with **React 19 + Vite**: Tokyo Night theme, interactive command palette (`/help`, `/pqc`, `/security`…), animated lattice background, French/English, and a hardened serverless contact form (Vercel → Brevo → Gmail).

## Structure

```
index.html, confidentialite.html, mentions-legales.html, 404.html   Vite entry pages
src/
  main.jsx, App.jsx, lang.jsx        app shell + FR/EN context
  components/                        TopBar, Terminal, Lattice, Profile, Projects, Contact, Footer
  data/content.js                    all page text, both languages
  styles/app.css                     theme and layout
static/                              served as-is: images, fonts, PDF, theme.js
api/contact.js → server/contact.js   the only server endpoint
scripts/check-dist.mjs               post-build secret / inline-code scan
tests/                               API tests + static security tests
```

## Run locally (Node 24)

```sh
npm ci
npm run dev      # hot-reload dev server (frontend only)
npm test         # 33 tests: API behaviour + security checks
npm run build    # production build + dist scan
npm run serve    # preview dist/ with the production headers and the API at http://127.0.0.1:8765
```

The contact form answers "unavailable" locally unless the production configuration matches — no fake success.

## Deploy

See [DEPLOYMENT.md](DEPLOYMENT.md) for the four Vercel environment variables, and [SECURITY.md](SECURITY.md) for how the API key is protected and how each OWASP Top 10:2025 category is handled.

## Content

Profile information comes from the supplied CV. Project screenshots were supplied by the owner; the Virus thumbnail is a conceptual illustration. No analytics, no trackers, no external fonts or scripts. Language and theme choices are stored locally for up to 180 days.
