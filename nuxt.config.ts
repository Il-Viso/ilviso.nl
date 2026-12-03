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
    '@vueform/nuxt',
  ],
  css: ['~/assets/css/main.css'],
  ui: { colorMode: false }, // light only: no @nuxtjs/color-mode, no .dark class
  site: { url: 'https://ilviso.nl', name: 'Il Viso', defaultLocale: 'nl' },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
})
