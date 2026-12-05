<script setup lang="ts">
import { nl } from '@nuxt/ui/locale'

// schema.org identity on every page, from content/business.yml (editable in Nuxt Studio).
// WebSite and WebPage nodes are added automatically by nuxt-schema-org.
// Open Graph defaults for every page; per-page tags are set in pages/[...slug].vue
useSeoMeta({ ogSiteName: useSiteConfig().name, ogLocale: 'nl_NL', ogType: 'website' })

const { data: business } = await useAsyncData('business', () => queryCollection('business').first())
if (business.value) {
  const { name, description, priceRange, logo, image, geo, telephone, email, address, sameAs, openingHours } = business.value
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
    <AppHeader />
    <NuxtPage />
    <AppFooter />
  </UApp>
</template>
