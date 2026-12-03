# Il Viso website

Website for **Il Viso** — https://ilviso.nl

The site is **Dutch (NL) only** — `site.defaultLocale: 'nl'` sets `<html lang="nl">`; Nuxt UI and Vueform use their Dutch locales.

Built with Nuxt 4, Nuxt Content (Markdown pages) and Nuxt UI (Reka UI + Tailwind CSS v4).

## Requirements

- [Deno](https://deno.com) 2.x — package manager
- [Node.js](https://nodejs.org) 22+ — runs Nuxt (via `npx`)

## Setup

```bash
deno install
```

Deno may ask to approve package build scripts (`deno approve-scripts`). Approved/denied scripts are tracked in `deno.json` → `allowScripts`.

## Development

```bash
npx nuxt dev        # http://localhost:3000
```

> Run Nuxt with `npx` (Node), not `deno run`. Under the Deno runtime `nuxt-og-image` crashes with `ERR_UNSUPPORTED_DIR_IMPORT`.

## Production

```bash
npx nuxt build      # server build → .output/
npx nuxt generate   # static build
npx nuxt preview    # preview the build locally
```

## Going live

Until launch the site is **hidden from search engines** (not password protected: anyone with the link can still open it). In `nuxt.config.ts`, `site.indexable: false` makes:

- `robots.txt` → `Disallow: /`
- every page → `<meta name="robots" content="noindex, nofollow">`

**For production:** remove `indexable: false` (and the `TEMPORARY` comment above it) from `site` in `nuxt.config.ts`, then push to `master`. Check afterwards:

```bash
curl -s https://ilviso.nl/robots.txt                       # no "Disallow: /", has Sitemap line
curl -s https://ilviso.nl/ | grep -o '<meta name="robots"[^>]*>'   # index, follow
```

Then submit `https://ilviso.nl/sitemap.xml` in Google Search Console.

## Project structure

```
app/
  app.vue                 root, wraps everything in <UApp>
  app.config.ts           Nuxt UI color mapping (primary = viso, secondary = accent)
  assets/css/main.css     Tailwind + Nuxt UI imports, Il Viso color theme
  pages/[...slug].vue     renders any page from content/
content/
  index.md                homepage (/)
public/                   static files (favicon, ...)
  fonts/                  self-hosted fonts + licenses
content.config.ts         Nuxt Content collections
nuxt.config.ts            modules + site config
vueform.config.ts         Vueform theme + Dutch locale
```

## Theme

Colors come from the old ilviso.nl site and are the default Nuxt UI theme:

| Tailwind color | Nuxt UI alias | Key shades |
| -------------- | ------------- | ---------- |
| `viso` (blue)  | `primary`     | `viso-200` `#b3e6ff`, `viso-300` `#80c4e8`, `viso-600` `#0089d0` (brand) |
| `accent` (brown)| `secondary`   | `accent-900` `#5a4833` |
| `neutral`      | `neutral`     | text ≈ old `#3c3c3c` / `#2b2b2b` |

Usage: `<UButton color="primary">`, `class="bg-viso-200 text-highlighted"`.

### Fonts

Self-hosted in `public/fonts/` (woff2 + woff, latin subset), declared with `@font-face` in `main.css`. No external font requests.

| Font | Use | Weights | License |
| ---- | --- | ------- | ------- |
| Roboto | body text (`font-sans`) | 400, 500, 600, 700 + italic 400, 700 | SIL OFL 1.1 (`public/fonts/Roboto-OFL.txt`) |
| Oooh Baby | `h1`/`h2` headings (`font-script`) | 400 | SIL OFL 1.1 (`public/fonts/OoohBaby-OFL.txt`) |

## Adding pages

Create a Markdown file in `content/`. The path becomes the URL:

| File                    | URL       |
| ----------------------- | --------- |
| `content/index.md`      | `/`       |
| `content/contact.md`    | `/contact`|
| `content/blog/first.md` | `/blog/first` |

Frontmatter `title` and `description` are used for the page title and SEO meta.

## Installed modules

| Module | Purpose |
| ------ | ------- |
| [`@nuxt/content`](https://content.nuxt.com) | Markdown-based pages from `content/` |
| [`@nuxtjs/mdc`](https://github.com/nuxt-modules/mdc) | Markdown components syntax (`::component`) — used by Content |
| [`nuxt-studio`](https://nuxt.studio) | Visual content editor for `content/` |
| [`@nuxt/ui`](https://ui.nuxt.com) | UI component library (`U*` components), built on Reka UI + Tailwind CSS v4. Also installs `@nuxt/icon`; its `@nuxtjs/color-mode` is disabled (`ui.colorMode: false`, light only) |
| [`@nuxt/fonts`](https://fonts.nuxt.com) | Web font loading/optimisation |
| [`@nuxt/image`](https://image.nuxt.com) | Optimised images (`<NuxtImg>`, `<NuxtPicture>`) |
| [`@nuxt/scripts`](https://scripts.nuxt.com) | Performant loading of third-party scripts (analytics, embeds) |
| [`@nuxtjs/seo`](https://nuxtseo.com) | SEO bundle: sitemap, robots, schema.org, OG images, SEO utils, link checker, site config |
| [`@nuxtjs/sitemap`](https://nuxtseo.com/sitemap) | `sitemap.xml` (also part of `@nuxtjs/seo`) |
| [`@nuxtjs/robots`](https://nuxtseo.com/robots) | `robots.txt` and robots meta (also part of `@nuxtjs/seo`) |
| [`@vueform/nuxt`](https://vueform.com) | Form builder (`<Vueform>`), configured in `vueform.config.ts` |
| [`@nuxt/eslint`](https://eslint.nuxt.com) | ESLint config (`eslint.config.mjs`) |
| [`@nuxt/hints`](https://github.com/nuxt/hints) | Dev-time performance/accessibility hints |

Supporting packages: `tailwindcss`, `@iconify-json/lucide` (Lucide icons bundled locally), `@tiptap/*` (rich-text editor packages used by Nuxt UI's Editor / Nuxt Studio), `better-sqlite3` (Nuxt Content database).

### Adding a module

```bash
npx nuxt module add <module> --packageManager=deno
```

## Updating packages

```bash
deno outdated                      # list outdated packages
deno outdated --update --latest    # update to latest
```

## Known issues

- **OG images are off** — no renderer installed. Enable with `npx nuxt-og-image enable takumi`.
- **ESLint crashes** — `typescript-eslint` does not support TypeScript 7 yet. Fix: pin `"typescript": "^6"`.
