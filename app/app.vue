<script setup lang="ts">
import { nl } from '@nuxt/ui/locale'

// schema.org identity on every page, from content/business.yml (editable in Nuxt Studio).
// WebSite and WebPage nodes are added automatically by nuxt-schema-org.
// Open Graph defaults for every page; per-page tags are set in pages/[...slug].vue
useSeoMeta({ ogSiteName: useSiteConfig().name, ogLocale: 'nl_NL', ogType: 'website' })
// Larger favicon next to favicon.ico (auto-linked): Google Search prefers a multiple of 48 px, sharper on high-DPI screens
useHead({ link: [{ rel: 'icon', type: 'image/png', sizes: '192x192', href: `${useRuntimeConfig().app.baseURL}favicon-192.png` }] })

const { data: business } = await useAsyncData('business', () => queryCollection('business').first())
if (business.value) {
  const { name, description, priceRange, logo, image, geo, founder, telephone, email, address, sameAs, openingHours } = business.value
  const abs = useAbsoluteUrl()
  const home = abs('/').replace(/\/?$/, '/')
  useSchemaOrg([
    // ponytail: a plain node, not defineLocalBusiness(): that resolver moves `logo` off a LocalBusiness into a second,
    // incomplete Organization node (#organization). Same @id, so WebSite/WebPage still link to it.
    {
      '@type': 'BeautySalon',
      '@id': `${home}#identity`,
      'url': home,
      name,
      description,
      priceRange,
      'logo': abs(logo),
      'image': abs(image),
      telephone,
      email,
      'address': { '@type': 'PostalAddress', ...address },
      'geo': geo ? { '@type': 'GeoCoordinates', ...geo } : undefined,
      'hasMap': geo ? `https://www.google.com/maps/search/?api=1&query=${geo.latitude},${geo.longitude}` : undefined,
      'areaServed': { '@type': 'City', 'name': address.addressLocality },
      'founder': founder ? { '@type': 'Person', name: founder } : undefined,
      'contactPoint': { '@type': 'ContactPoint', 'contactType': 'customer service', telephone, email, 'availableLanguage': 'nl' },
      sameAs,
      'openingHoursSpecification': openingHours.map(h => ({ '@type': 'OpeningHoursSpecification', ...h })),
    },
    defineWebSite({ description }),
  ])
}
</script>

<template>
  <UApp :locale="nl">
    <NuxtRouteAnnouncer />
    <!-- Skip link (WCAG 2.4.1): first Tab stop, visible only on focus, jumps past header and menu -->
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-default focus:px-6 focus:py-3 focus:font-semibold focus:text-primary focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-primary"
    >Naar hoofdinhoud</a>
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </UApp>
</template>
