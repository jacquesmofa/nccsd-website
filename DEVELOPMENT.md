# Development notes: Nigerian Canadian Community & Sports Development (NCCSD)

North York not-for-profit (Executive Director Julius Fagbemi) using sport, mentorship, youth workshops and food support (Kick Out Hunger) for Nigerian Canadian and newcomer families.

- Live domain: https://nigeriancanadiancommunitysportdevelopment.com
- Host: HostGator (server `gator3095.hostgator.com`, cPanel user `irineashu`, site folder `/home3/irineashu/nigeriancanadiancommunitysportdevelopment.com`).
- Design and audience: `brand-dna.md`. Placeholders: `PLACEHOLDERS.md`. Owner steps: `docs/DEPLOY.md`.

## Studio rules (Jacques' web studio: apply to every task)
- This site must look custom-made for this client, never like a template. Never reuse another client's palette, font pairing, layout rhythm or signature element.
- Read `brand-dna.md` before any design or content change. Items marked ❓ are not confirmed: ask, don't invent.
- Real copy and real photos only. Never invent reviews, testimonials, statistics, people or partner logos. Every placeholder goes in `PLACEHOLDERS.md`.
- Done means: `npm ci && npm run build` passes, desktop and mobile checked, alt text, AA contrast, page titles/descriptions, compressed images.
- Push to `main` only after the build passes and the change is verified (pushing deploys). Never commit secrets.
- Report to Jacques in plain language with the live link; click-by-click steps for anything he must do.
- Commits and pull requests: author is Jacques Mofa <245858745+jacquesmofa@users.noreply.github.com>. No co-author, session or tool attribution lines in commit messages or pull request descriptions (owner decision, 28 Nov 2026).

## Stack (built from scratch 28 Nov 2026, studio engine)
- Vite 8 + React 19 + TypeScript + Tailwind 3 + React Router 7. Fonts self-hosted (@fontsource), icons Remix Icon bundled from npm.
- `npm ci && npm run build` → `out/` (= `vite build` + `scripts/social-pages.mjs` + `scripts/prerender.mjs`). `npm run dev` for local preview.
- Routes: /, /about, /programs, /kick-out-hunger, /get-involved, /gallery, /gallery/:slug, /contact, /privacy. Every route has a line in `src/content/seo.json` (add one for a new page).
- Food programme: Kick Out Hunger (`src/content/pages/food.json`, page /kick-out-hunger).

## Content and editors
- ALL visitor-facing text, photos and links live in `src/content/` (`site.json` = organisation, contact, socials, Web3Forms key, donations; `layout/*.json`; `pages/*.json`; `gallery.json`; `seo.json`). No hard-coded copy in components.
- Contact lines come from `site.json > contact` through `src/lib/contact.ts`; an empty line is hidden. Forms (`src/lib/forms.ts`): Web3Forms when `forms.web3formsKey` is set, else the visitor's email app, else hidden.
- Photos are full addresses; `src/lib/photo.ts` sizes Cloudinary and Pexels addresses and passes editor uploads (`/media/uploads/...`) through.
- Pages CMS (`.pages.yml`, app.pagescms.org) and Sveltia (`public/admin/`, https://nigeriancanadiancommunitysportdevelopment.com/admin/). BOTH GENERATED: `npm run cms:config` from the JSON + `scripts/cms-registry.mjs`; `npm run cms:check` in CI. Never edit them by hand. An empty list needs a `sample` in `FIELD_HINTS`.
- Sveltia "Sign In with GitHub": `public/api/*.php`; the deploy writes `out/api/oauth-config.php` from Actions secrets `CMS_GITHUB_CLIENT_ID` / `CMS_GITHUB_CLIENT_SECRET`. Without them use "Sign In Using Access Token".

## Deploy
- `.github/workflows/deploy.yml`: push to `main` → build → FTPS upload of `out/` → live check. Secrets `FTP_SERVER` (= gator3095.hostgator.com), `FTP_USERNAME`, `FTP_PASSWORD`. Repo variable `DEPLOY_TARGET`: `preview` (→ /preview/, noindex) or `production` (→ root). Default here: **production** (live since 29 Nov 2026; the old WordPress files are still in the site folder, untouched, and `/preview/` is a leftover copy).
- `public/.htaccess`: one canonical host (https://nigeriancanadiancommunitysportdevelopment.com), clean addresses, per-page share files, SPA fallback, caching.
- The workspace can't load Pexels/Cloudinary: check photos on the live site in the browser.
