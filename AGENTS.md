# AGENTS.md

Guidance for AI coding agents working on the Il Viso website. Human-facing setup and module overview: `README.md`.

## Quick facts

| | |
| --- | --- |
| Site | **Il Viso** — `https://ilviso.nl` (`site.url` / `site.name` in `nuxt.config.ts`) |
| Language | **Dutch (`nl`) only** — see [Language](#language) |
| Stack | Nuxt 4 (`app/` dir), Nuxt Content 3, Nuxt UI 4 (Reka UI + Tailwind CSS v4) |
| Package manager | **Deno** (never npm/pnpm/yarn) |
| Runtime | **Node via `npx`** (never `deno run` for Nuxt) |
| Local instructions | Read `AGENTS.local.md` if it exists (machine-local, untracked) |

## Build & Test

```bash
deno install                 # install dependencies
npx nuxt dev                 # dev server on http://localhost:3000
npx nuxt prepare             # regenerate types; quickest config check
npx nuxt build               # production build → .output/
npx nuxt generate            # static build
npx nuxt preview             # preview a build
```

Quality gate after a change:
1. `npx nuxt prepare` finishes with no `ERROR`/`WARN` (except the accepted ones under [Known issues](#known-issues-accepted-for-now)).
2. If a dev server is running, `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3000/` returns `200`.
3. `npx eslint .` currently crashes (see Known issues), so it's not part of the gate yet.

Only one `nuxt dev` can run per project (lock file). If the user's dev server already runs on port 3000, test against it instead of starting another.

## Architecture overview

```
app/
  app.vue                 root: <UApp :locale="nl"> + AppHeader / NuxtPage / AppFooter
  app.config.ts           Nuxt UI color aliases (primary = viso, secondary = accent), prose h3 size
  assets/css/main.css     Tailwind + Nuxt UI imports, @font-face, Il Viso theme, --ui-header-height
  components/
    AppHeader.vue         sticky UHeader: logo, menu (Behandelingen ▾ / Tarieven / Over Il Viso / Contact), phone. New treatment hubs go in the dropdown, keep the top level small
    AppFooter.vue         UFooter: contact, Behandelingen (collapsible on mobile), Il Viso pages, social icons. 1 column on mobile, 2 from md, 4 from lg
    content/              MDC components for Markdown (see Content)
  utils/navigation.ts     hubPages: the treatment hub links shared by header dropdown and footer
  pages/[...slug].vue     catch-all: renders any page from content/, sets SEO meta, breadcrumb (Home > Alle behandelingen > page, plus BreadcrumbList JSON-LD)
content/
  index.md                homepage (/); every .md here becomes a route
public/
  fonts/                  self-hosted woff2/woff + OFL licenses
  images/                 content images (from the old site), served via <NuxtImg>
modules/image-sizes.ts    local module: image width/height map for image-grid (read at build)
content.config.ts         Nuxt Content collection `content` (source: **)
nuxt.config.ts            modules, css, site config (url, name, defaultLocale)
```

- Pages are Markdown in `content/`, queried with `queryCollection('content').path(route.path)` in `[...slug].vue`. Unknown paths throw a 404.
- Frontmatter `title`/`description` → `useSeoMeta` in `[...slug].vue`.
- Header, menu and footer are Vue components (not content). Page content is Markdown only.
- `[...slug].vue` has no `UContainer`: each content component sets its own width so the hero can be full-bleed.

## Tooling rules

- **Deno for packages:**
  - `deno install`, `deno add npm:<pkg>`, `deno remove <pkg>`
  - `deno outdated`, `deno outdated --update --latest`
  - New Nuxt modules: `npx nuxt module add <module> --packageManager=deno`
  - Module install logs print `pnpm add …` hints regardless of package manager; translate them to `deno add npm:…`.
  - Build-script approvals live in `deno.json` → `allowScripts`.
- **Node for running Nuxt:** `npx nuxt …`. Do NOT use `deno run -A npm:nuxt …`: `nuxt-og-image` fails under Deno (`ERR_UNSUPPORTED_DIR_IMPORT`).

## Styling / UI

- Use **Nuxt UI components** (`UApp`, `UMain`, `UContainer`, `UButton`, `UAlert`, …) and Tailwind utility classes. No custom CSS frameworks, no hand-rolled components when a Nuxt UI one exists.
- `app/assets/css/main.css` must keep `@import "tailwindcss";` and `@import "@nuxt/ui";`; it's registered via `css` in `nuxt.config.ts`.
- `app/app.vue` must wrap the app in `<UApp>` (needed for toasts, tooltips, overlays).
- Use theme tokens (`var(--ui-bg)`, `text-highlighted`, `bg-default`, …), never hard-coded colors like `#fff`. The site is **light mode only** (`ui.colorMode: false` in `nuxt.config.ts`); don't add `dark:` classes.
- Icons: Lucide, bundled locally via `@iconify-json/lucide` (`i-lucide-<name>`).

### Theme "Il Viso"

Colors from the old ilviso.nl site, defined in `main.css` (`@theme static`), mapped in `app/app.config.ts`:

| Scale | Nuxt UI alias | Key shades |
| --- | --- | --- |
| `viso` (blue) | `primary` | `viso-200` `#b3e6ff` (light bg), `viso-300` `#80c4e8`, `viso-600` `#0089d0` (brand) |
| `accent` (brown) | `secondary` | `accent-900` `#5a4833` |
| `neutral` | `neutral` | Tailwind default (≈ old `#3c3c3c` / `#2b2b2b`) |

- Light-mode `--ui-primary` is `viso-700`, not the brand `viso-600`: `#0089d0` is 3.8:1 on white (fails WCAG AA). Use `viso-600`/`viso-200` for backgrounds and accents, not for small text on white.
- Use `primary`/`secondary` (`color="primary"`, `text-primary`) rather than `viso-*`, unless a specific shade is needed.

### Fonts

- **Self-hosted only** (`public/fonts/`, woff2 + woff, latin subset, SIL OFL 1.1, licenses next to them). Never load fonts from Google Fonts or other CDNs.
- `Roboto` (400/500/600/700, italic 400/700) = `--font-sans` (body, Nuxt UI). `Oooh Baby` (400 only) = `--font-script` / `font-script`, applied to `h1`/`h2` in `main.css`.
- `@font-face` rules live in `main.css`; because they're declared there, `@nuxt/fonts` doesn't fetch these families remotely. New font/weight → add files to `public/fonts/` + an `@font-face` rule. Only add fonts whose license allows self-hosting on a commercial site.
- Don't put `font-bold` etc. on `h1`/`h2`: Oooh Baby has no bold, browsers fake it.

## Content

- Markdown in `content/` is styled automatically by Nuxt UI prose components.
- Use Nuxt UI components in Markdown via MDC: `::u-alert{color="success" title="…"}`.
- Every page needs frontmatter `title` and `description` (Dutch). `title` is also the breadcrumb label: keep it short (e.g. "IPL ontharen"); the `h1` can be longer. Brand spelling: "MedCos IPL-SHR".
- Treatment page layout: `page-title` → intro `rich-text{lead}` with buttons → `trust-bar` → (`video-embed`) → `faq` with photo → (`before-after`) → `step-tiles` "Zo verloopt je eerste bezoek" → `review-tiles` → (`see-also`) → `cta-banner`.
- Treatment pages: use question subheadings (`## Hoe lang duurt …?`) or a `::faq` section, with the answer directly below (aim for 40–60 words); Google can show them in "Mensen vragen ook". Only facts from the salon (site, price list, its own posts), no invented claims. No prices in FAQ answers: a "Wat kost …?" question only links to `/tarieven` (prices live in one place).
- Per page `seo` block in frontmatter (typed in `content.config.ts`, a form in Nuxt Studio), used by `[...slug].vue`:
  - `seo.title`: `<title>` / `og:title`, max ~50 chars (`| Il Viso` is appended). Falls back to `title`.
  - `seo.description`: optional override; otherwise `description` is used. Keep descriptions 120–155 chars.
  - `seo.image`: share image (`og:image`), cropped to 1200×630 JPEG via `@nuxt/image` and prerendered. Use a source ≥ 1200 px wide; falls back to `image` in `business.yml`.
  - `seo.keywords`: list → `<meta name="keywords">`. Google ignores this tag; it documents each page's target search terms.
  - Site-wide `og:site_name`, `og:locale` (`nl_NL`) and `og:type` are set in `app.vue`.
  - `public/images/contact-kaart.jpg` (contact share image) is a composed image: PDOK/Kadaster map (CC BY 4.0, attribution in the image) + marker + address + logo. Not Google Maps: its terms don't allow saved map images. Redo it if the address or logo changes.
- Site components in `app/components/content/` (each sets its own `UContainer`; see `content/index.md` for examples):

  | MDC | Props | Slot |
  | --- | --- | --- |
  | `::hero-banner` | `image`, `title` (the page `h1`), `button: {label, to}`, `usps: [{icon, label}]` | intro text (desktop: text on the photo behind a white fade; below `lg`: photo on top, text below) |
  | `::page-title` | `tag: h1\|h2` (default `h2`), `subtitle`, `highlight` (boolean, default on; off: `{:highlight="false"}`) | heading text (script font + optional soft blue highlighter stroke that hugs each line, all screen sizes). Pages without a hero use `tag="h1"` |
  | `::rich-text` | `image`, `alt`, `imagePosition: left\|right` (default right), `buttons: [{label, to}]` (first solid, rest outline), `lead` (boolean: text a size larger), `priority` (boolean: image loads right away with high priority; set it on the first rich-text when it's the top block under the page title, never more than one per page) | Markdown; centered when there's no image. `##` = script-font subheading. Nested MDC needs `:::` |
  | `::image-grid` | `items: [{image, title, subtitle, to, align: left\|right}]`, `columns: 2\|3` (from `lg`, default 3; 2 suits 4 tiles) | — (dark fade behind the title for contrast, "Bekijk behandeling →" pill as link cue) |
  | `::icon-tiles` | `title` (`h2`), `items: [{icon, title, to}]` (`icon` = `i-lucide-…`) | — |
  | `::step-tiles` | `title` (`h2`), `items: [{title, text}]` (numbered automatically; without `items` the shared steps from `visitSteps` in `business.yml`, used on home and every treatment page) | — (column + arrows down below `lg`, one row + arrows right from `lg`; never partly wrapped) |
  | `::review-tiles` | `title` (`h2`), `link` (Google Maps) | — (3 from `content/reviews.yml`: first reviews whose `treatments` list this page's path, then the rest in file order; hidden when empty) |
  | `::cta-banner` | `title` (`h2`), `button: {label, to}` | subtitle (full-bleed blue band, put it last on a page; white main button + "Bel …" button with the number from `business.yml`) |
  | `::price-list` | `title` (`h2`), `groups: [{title, items: [{name, price}]}]` (`price` = number in euro) | — (groups in 2 columns from `md`) |
  | `::video-embed` | `title` (a11y label), `src` (file in `public/videos/`) or `youtube` (video id); for Google video results: `uploadDate` (YYYY-MM-DD, first published), `description`, `poster` (still image, needed with `src`), `lang` (if not Dutch) | — (YouTube is a click-to-load no-cookie facade from `@nuxt/scripts`; a schema.org `VideoObject` is added only when `uploadDate` is set) |
  | `::faq` | `title` (`h2`, script font, no highlighter stroke), `image`, `alt`, `imagePosition: left\|right` (default right; photo beside the questions from `lg`, sticky; below them on mobile) | `:::faq-item{question="…?"}` blocks (add `open` to the first); the answer is Markdown inside the item. Below the questions a "Staat je vraag er niet tussen?" card: call, WhatsApp (when `whatsapp` is set in `business.yml`; message names the page `title`) and Afspraak maken. One card with all questions; native `<details>` with the question as `h3`, so every answer is in the HTML and Google can use it for "Mensen vragen ook". Not UAccordion: it renders the question in a `div` |
  | `::trust-bar` | — | — (row of trust points from `trust` in `content/business.yml`; under the intro of treatment pages) |
  | `::before-after` | `title` (`h2`), `items: [{image, alt, caption}]` (one image per result, usually a combined before/after photo; images in `public/images/resultaten/`) | — (only real client photos with permission, unedited) |
  | `::see-also` | `to`, `title`, `label` (default "Lees ook"), `icon` (default arrow) | short text on why to read the other page (link card to a closely related page; use it between pages that target similar search terms, e.g. permanente ontharing ↔ IPL ontharen) |
  | `::treatment-list` | `title` (`h2`) | — (links to every page in `content/alle-behandelingen/`: label + subtitle from the page's first `::page-title` (fallback frontmatter `title`), sorted by label; queried, so a new treatment page shows up by itself. On `/alle-behandelingen`) |
  | `::contact-section` | — | — (contact details + opening hours from `content/business.yml`, click-to-load Google Maps, contact form) |

  Image grid is a CSS-columns masonry: tiles keep the image's own aspect ratio, so crop the image to the tile shape you want.
  Tile `width`/`height` come from `modules/image-sizes.ts`, which reads every `public/images` file's size at build (JPEG/PNG/WebP, `appConfig.imageSizes`). New image in dev → restart the dev server.
  Each tile is one `h3` (`subtitle` is a smaller `<span>` inside it) and one schema.org `Service` (name = subtitle + title, `@id` = `<to>#service-<slug>`, provider = `#identity`). nuxt-schema-org dedupes nodes by `#fragment` only: keep fragments unique.
- `app/components/content/` is only picked up when the dev server starts. A newly created folder needs a dev server restart.
- Schema.org (JSON-LD, `nuxt-schema-org` from `@nuxtjs/seo`): `WebSite` + `WebPage` are automatic. The business identity (`BeautySalon`: description, price range, logo, photo, geo, address, phone, opening hours, socials) comes from `content/business.yml` (data collection `business`), rendered in `app.vue`. Per page: frontmatter `schemaType` (WebPage/AboutPage/ContactPage/CollectionPage) in `[...slug].vue`. All of it is editable as forms in Nuxt Studio, because the fields are typed in `content.config.ts`.
  - Don't name a frontmatter field `schemaOrg`: nuxt-schema-org has a build hook on that key. Its own `defineSchemaOrgSchema()` is `record<string, any>`, which Studio can't show as a form.
  - The page collection is `**/*.md`, so YAML/JSON files in `content/` are not pages.
  - The identity is a plain node, not `defineLocalBusiness()`: that resolver moves `logo` into a second, incomplete `#organization` node. Hand-written nodes build absolute `@id`s/URLs with `useAbsoluteUrl()` (`app/utils/absolute-url.ts`, site url + app base) so they match the generated ones.
  - `BreadcrumbList` is only added below the homepage (an empty one is invalid).
  - Each `WebPage` gets `primaryImageOfPage` (= `seo.image`, else the salon photo). `ContactPage`/`AboutPage` also get `about` + `mainEntity` → `#identity`.
  - Frontmatter values containing `: ` must be quoted, or YAML silently mangles the whole frontmatter.
  - The deploy workflow sets `NUXT_SITE_URL` to the Pages origin, so canonical/sitemap/schema URLs point at the host the build is served from.
- Google reviews are copied by hand into `content/reviews.yml` (data collection `reviews`, editable in Studio): no API key, no scraping. Copy text verbatim, never translate, no owner replies. Never add made-up reviews.
- `<NuxtImg sizes>`: always prefix with a breakpoint (`sm:100vw lg:50vw`). A bare `100vw` maps to a 1px screen in `@nuxt/image` 2.x and gives a 1–2px image.

## Accessibility (WCAG 2.2 AA)

Target is WCAG 2.2 AA (European Accessibility Act / EN 301 549). Keep these in place:
- Skip link "Naar hoofdinhoud" in `app.vue` → `UMain id="main" tabindex="-1"` in `[...slug].vue`.
- `html { scroll-padding-top }` in `main.css`: the sticky header never covers anchors or focused elements (2.4.11).
- Focus rings: solid `outline-primary` (≥3:1), never a transparent `/25` variant.
- Text colors: headings `text-primary` (viso-700). Brand `viso-600` fails on white for small text and on the `primary-200` highlighter. Rating stars `amber-600`.
- White text on photos needs the dark fade (image-grid). Measure with a contrast checker when adding light photos.
- Links with `target="_blank"` say so: `aria-label="… (opent in nieuw tabblad)"` or an `sr-only` span.
- Hover/scale/translate animations only under `motion-safe:` (or `motion-reduce:transition-none`).
- `alt` describes what the photo shows (who/what/action), not search terms. Decorative images (hero, image-grid tiles whose link already has a heading) get `alt=""`.
- Videos with speech need captions (`<track>`); not done yet for `medcos-ipl-shr.mp4`.
- Contact form: focus moves to the first error on submit; a `role="status"` line announces the mail app opening.

## Language

**Dutch (`nl`) only.** All content, UI text, meta titles/descriptions and form labels are in Dutch. No i18n module, no multilingual routing.

- `<html lang="nl">`: `site.defaultLocale: 'nl'` in `nuxt.config.ts` (applied by Nuxt SEO).
- Nuxt UI component strings: `<UApp :locale="nl">` in `app/app.vue` (`import { nl } from '@nuxt/ui/locale'`).
- Form validation messages: written in Dutch in `ContactForm.vue`.

## Module quirks (don't undo)

- **`@nuxt/fonts` is listed before `@nuxt/ui`** in `modules` and installed as a direct dependency (1.x). `@nuxt/ui` 4.12 bundles `@nuxt/fonts` 0.14; `nuxt-og-image` (part of `@nuxtjs/seo`) needs ≥1.0 and logs an ERROR otherwise. Keep the order.
- **Forms use Nuxt UI `UForm`**, not a form library. Vueform was removed: its global plugin put ~1.4 MB of JS on every page.
- **Nuxt Studio is off in production builds** (`$production: { studio: false }`): Studio's login needs a server and GitHub Pages is static, and it prefetched ~300 KiB of editor JS on every page. Re-enable when hosting on a server with Studio auth.
- **`[...slug].vue` strips the trailing slash** from `route.path` before querying. GitHub Pages redirects `/contact` to `/contact/`; with the slash the payload key misses and the browser downloads the whole content database (sqlite wasm).
- `@nuxtjs/sitemap` and `@nuxtjs/robots` are also included in `@nuxtjs/seo`; they're listed explicitly too.
- `site.name` must stay set, or titles render as `… | %siteName`.
- **Studio form defaults come from JSDoc**, not `withDefaults`: a boolean prop that defaults to `true` needs `/** … @defaultValue true */`, or Studio shows the toggle off and drops `false` on save. This needs `"compilerOptions": { "strict": true }` in the root `tsconfig.json` (nuxt-component-meta extends that file; without strict it loses all prop JSDoc). Dev server restart after changing it.

## Known issues (accepted for now)

- **OG images are off**: no renderer installed (`npx nuxt-og-image enable takumi` to enable). The warning in the dev log is expected.
- **ESLint crashes**: `typescript-eslint` doesn't support TypeScript 7 (`typescript ^7.0.2`). Fix is pinning `"typescript": "^6"`; ask the user before changing.
- **Contact form has no mail backend**: `ContactForm.vue` opens the visitor's mail app (`mailto:`) with the message filled in. A real backend (server route + SMTP/mail API) needs a provider choice first.

## Conventions

- Keep changes minimal; prefer Nuxt UI / Nuxt modules over new dependencies.
- No starter/demo placeholders; they were removed on purpose.
- Git: don't commit or push unless the user asks.

## Local instructions

If `AGENTS.local.md` exists next to this file, read it and follow it too. It holds machine-local setup, is excluded from git, and must never be committed or copied into tracked files.
