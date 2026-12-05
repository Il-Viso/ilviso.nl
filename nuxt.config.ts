// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/fonts', // ponytail: listed before @nuxt/ui so 1.x wins over ui's bundled 0.14 (og-image needs >=1)
    '@nuxt/ui',
    '@nuxt/scripts',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxtjs/mdc',
    'nuxt-studio',
    '@nuxtjs/seo',
  ],
  css: ['~/assets/css/main.css'],
  ui: { colorMode: false }, // light only: no @nuxtjs/color-mode, no .dark class
  // Static hosting (GitHub Pages) has no /api/_nuxt_icon route: icons not in the prerendered HTML must be in the
  // client bundle. Default scan skips .ts, so add it for app/utils/navigation.ts (header dropdown icons).
  icon: { clientBundle: { scan: { globInclude: ['**/*.{vue,ts,md,yml}'] } } },
  // TEMPORARY until launch: indexable false = robots.txt "Disallow: /" + noindex meta. Remove for production (see README "Going live").
  site: { url: 'https://ilviso.nl', name: 'Il Viso', defaultLocale: 'nl', currentLocale: 'nl', indexable: false },
  // Studio in production needs a server for its login; GitHub Pages is static, so it can't work there and only
  // added ~300 KiB (gzip) of prefetched editor JS to every page. Local `nuxt dev` Studio is unaffected.
  // Re-enable when hosting on a server with Studio auth set up.
  $production: { studio: false },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})
