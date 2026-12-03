<script setup lang="ts">
import { nl } from '@nuxt/ui/locale'

// schema.org identity on every page, from content/business.yml (editable in Nuxt Studio).
// WebSite and WebPage nodes are added automatically by nuxt-schema-org.
const { data: business } = await useAsyncData('business', () => queryCollection('business').first())
if (business.value) {
  const { name, telephone, email, address, sameAs, openingHours } = business.value
  useSchemaOrg([
    defineLocalBusiness({
      '@type': 'BeautySalon' as 'HealthAndBeautyBusiness', // valid schema.org subtype, missing from the typings
      name,
      telephone,
      email,
      address,
      sameAs,
      logo: '/logo.png',
      openingHoursSpecification: openingHours,
    }),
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
