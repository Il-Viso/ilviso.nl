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
  app.vue                 root: <UApp :locale="nl"> wrapper
  app.config.ts           Nuxt UI color aliases (primary = viso, secondary = accent)
  assets/css/main.css     Tailwind + Nuxt UI imports, @font-face, Il Viso theme
  pages/[...slug].vue     catch-all: renders any page from content/, sets SEO meta
content/
  index.md                homepage (/); every .md here becomes a route
public/
  fonts/                  self-hosted woff2/woff + OFL licenses
content.config.ts         Nuxt Content collection `content` (source: **)
nuxt.config.ts            modules, css, site config (url, name, defaultLocale)
vueform.config.ts         Vueform theme + Dutch locale
```

- Pages are Markdown in `content/`, queried with `queryCollection('content').path(route.path)` in `[...slug].vue`. Unknown paths throw a 404.
- Frontmatter `title`/`description` → `useSeoMeta` in `[...slug].vue`.
- No custom components yet (`app/components/` was removed with the starter demos).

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
- Use theme tokens (`var(--ui-bg)`, `text-highlighted`, `bg-default`, …), never hard-coded colors like `#fff`. The site follows system light/dark mode (`@nuxtjs/color-mode`); hard-coded colors break dark mode.
- Icons: Lucide, bundled locally via `@iconify-json/lucide` (`i-lucide-<name>`).

### Theme "Il Viso"

Colors from the old ilviso.nl site, defined in `main.css` (`@theme static`), mapped in `app/app.config.ts`:

| Scale | Nuxt UI alias | Key shades |
| --- | --- | --- |
| `viso` (blue) | `primary` | `viso-200` `#b3e6ff` (light bg), `viso-300` `#80c4e8`, `viso-600` `#0089d0` (brand) |
| `accent` (brown) | `secondary` | `accent-900` `#5a4833` |
| `neutral` | `neutral` | Tailwind default (≈ old `#3c3c3c` / `#2b2b2b`) |

- Light-mode `--ui-primary` is `viso-700`, not the brand `viso-600`: `#0089d0` is 3.8:1 on white (fails WCAG AA). Use `viso-600`/`viso-200` for backgrounds and accents, not for small text on white. A `.dark` block restates Nuxt UI's 400-shade defaults; keep it.
- Use `primary`/`secondary` (`color="primary"`, `text-primary`) rather than `viso-*`, unless a specific shade is needed.

### Fonts

- **Self-hosted only** (`public/fonts/`, woff2 + woff, latin subset, SIL OFL 1.1, licenses next to them). Never load fonts from Google Fonts or other CDNs.
- `Roboto` (400/500/600/700, italic 400/700) = `--font-sans` (body, Nuxt UI). `Oooh Baby` (400 only) = `--font-script` / `font-script`, applied to `h1`/`h2` in `main.css`.
- `@font-face` rules live in `main.css`; because they're declared there, `@nuxt/fonts` doesn't fetch these families remotely. New font/weight → add files to `public/fonts/` + an `@font-face` rule. Only add fonts whose license allows self-hosting on a commercial site.
- Don't put `font-bold` etc. on `h1`/`h2`: Oooh Baby has no bold, browsers fake it.

## Content

- Markdown in `content/` is styled automatically by Nuxt UI prose components.
- Use Nuxt UI components in Markdown via MDC: `::u-alert{color="success" title="…"}`.
- Every page needs frontmatter `title` and `description` (Dutch).

## Language

**Dutch (`nl`) only.** All content, UI text, meta titles/descriptions and form labels are in Dutch. No i18n module, no multilingual routing.

- `<html lang="nl">`: `site.defaultLocale: 'nl'` in `nuxt.config.ts` (applied by Nuxt SEO).
- Nuxt UI component strings: `<UApp :locale="nl">` in `app/app.vue` (`import { nl } from '@nuxt/ui/locale'`).
- Vueform messages: `locale: 'nl'` in `vueform.config.ts`.

## Module quirks (don't undo)

- **`@nuxt/fonts` is listed before `@nuxt/ui`** in `modules` and installed as a direct dependency (1.x). `@nuxt/ui` 4.12 bundles `@nuxt/fonts` 0.14; `nuxt-og-image` (part of `@nuxtjs/seo`) needs ≥1.0 and logs an ERROR otherwise. Keep the order.
- **Vueform** needs both `@vueform/nuxt` (module) and `@vueform/vueform` (library), plus `vueform.config.ts` in the root. Without the config file the plugin template fails (`NUXT_B1001`).
- `@nuxtjs/sitemap` and `@nuxtjs/robots` are also included in `@nuxtjs/seo`; they're listed explicitly too.
- `site.name` must stay set, or titles render as `… | %siteName`.

## Known issues (accepted for now)

- **OG images are off**: no renderer installed (`npx nuxt-og-image enable takumi` to enable). The warning in the dev log is expected.
- **ESLint crashes**: `typescript-eslint` doesn't support TypeScript 7 (`typescript ^7.0.2`). Fix is pinning `"typescript": "^6"`; ask the user before changing.
- Vite may warn that Vueform optional deps (`wnumb`, `nouislider`, `trix`, `lodash`, `axios`) can't be resolved. Only needed for slider / rich-text / file-upload elements; install them when those are used.

## Conventions

- Keep changes minimal; prefer Nuxt UI / Nuxt modules over new dependencies.
- No starter/demo placeholders; they were removed on purpose.
- Git: don't commit or push unless the user asks.

## Local instructions

If `AGENTS.local.md` exists next to this file, read it and follow it too. It holds machine-local setup, is excluded from git, and must never be committed or copied into tracked files.
