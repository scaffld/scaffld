# SCAFFLD website

Marketing site for SCAFFLD, a web studio for every kind of business. Live at
https://scaffld.github.io/scaffld/. This repository is **public**: never commit secrets,
client data, internal pricing notes or sales material.

## Stack

Vite 8, React 19 (JavaScript, no TypeScript), React Router 7, Tailwind CSS 4
(`@theme` in `src/index.css`, no config file), GSAP 3, Lenis, matter-js.
Import alias: `@` = `/src`.

## Commands

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

To reproduce the GitHub Pages build (PowerShell): `$env:BASE_PATH="/scaffld"; npm run build`.
There is no test suite and no type check.

## Layout

| Path | Contents |
|---|---|
| `src/constant/site.js` | Site copy, contacts, projects, services, packages, FAQ |
| `src/terms/term.md`, `term-id.md` | Terms of Service, English and Indonesian |
| `src/pages/` | `Home`, `Projects`, `About`, `Terms`, `NotFound` |
| `src/components/` | Shared UI. `CircularGallery` (WebGL2) and `FallingText` (matter-js) are large and self-contained |
| `src/lib/` | GSAP setup, scroll reveals, minimal markdown parser |
| `src/assets/<project>/` | Project screenshots (WebP, hero is 16:9) |
| `public/` | Fonts, background shapes, favicon, OG image |

Routes: `/`, `/projects`, `/about`, `/terms`. `/services` redirects to `/about#services`.
`/` and `/projects` have no footer.

## Rules

- Copy and data belong in `src/constant/site.js`. Some page headings are still inline in
  `src/pages/`; move text into `site.js` when you rework a section.
- **No prices anywhere on the site**, including the FAQ and the inquiry form. Owner's decision.
- Positioning is general: every kind of business. Do not narrow it to F&B, tourism or property.
- Never invent clients, testimonials, metrics or years of experience.
- Keep it JavaScript. Do not add TypeScript or migrate frameworks unless asked.
- Do not add a dependency without saying why the existing ones cannot do the job.
- Match the style of the file you are editing. There is no Prettier config.
- Resolve `public/` paths used from JavaScript against `import.meta.env.BASE_URL`.
  A hardcoded `/...` breaks on GitHub Pages.
- The inquiry form must never report success unless EmailJS accepted the message.
  Without the three `VITE_EMAILJS_*` variables it hands off to WhatsApp.
- Do not submit the real form while testing; it emails the studio inbox.
- `VITE_*` values are visible in the built bundle. Put nothing secret behind that prefix.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages, so a
push is a production release. Commit or push only when asked. The workflow copies
`index.html` to `404.html` so deep links load the app.

## Done means

1. `npm run lint` and `npm run build` pass.
2. Changed screens checked at 390, 768 and 1440 px wide.
3. Keyboard use and `prefers-reduced-motion` still work.
4. Report what you checked and what you did not.

## Known traps (delete each line once fixed)

- `npm run lint` fails: `restaurantHero` is imported but unused in `src/constant/site.js`.
- `RECON.md` and `DIFF.md` are the history of the first build. Their colours (`#ED3140`),
  display font (Befafes), `/services` page and test results are out of date. Code wins.
- Dark text on the red surface fails WCAG AA (`#140f0f` on `#b81d0c` is 2.9:1).
- Befafes is preloaded and declared but unused; `--font-display` is SF UI Display.
- The Terms files and `README.md` still describe an F&B, tourism or hospitality focus.
