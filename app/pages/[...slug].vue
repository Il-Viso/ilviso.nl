<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

const route = useRoute()

// GitHub Pages redirects /contact to /contact/. Without the trailing slash the key matches the prerendered payload;
// with it the browser would download the whole content database (sqlite wasm + dump, ~900 KiB) to run the query.
const path = route.path.replace(/(.)\/+$/, '$1')
const { data: page } = await useAsyncData('page-' + path, () => {
  return queryCollection('content').path(path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// `seo` = the SEO fields in the page frontmatter (Nuxt Studio: page settings > SEO), see content.config.ts
const { data: business } = useNuxtData<BusinessCollectionItem>('business')
const abs = useAbsoluteUrl()
const seo = page.value.seo
const title = seo?.title || page.value.title
const description = seo?.description || page.value.description
// Share image: cropped to 1200×630 JPEG, the size Facebook/LinkedIn/WhatsApp expect. Smaller sources aren't enlarged
// (so no og:image:width/height); under 600 px wide Facebook shows a small thumbnail instead of a large card.
// @nuxt/image prerenders the generated URL, so it works on static hosting. The URL already has the app base.
const shareSource = seo?.image || business.value?.image
const shareImage = shareSource && new URL(useImage()(shareSource, { width: 1200, height: 630, format: 'jpg' }), abs('/')).href
useSeoMeta({
  title,
  description,
  keywords: seo?.keywords?.join(', '),
  ogTitle: title,
  ogDescription: description,
  ogImage: shareImage,
  ogImageAlt: title,
  twitterCard: 'summary_large_image',
})

// Merges into the WebPage node nuxt-schema-org adds (its name/description come from the SEO meta above)
// primaryImageOfPage: Google may show it as the thumbnail next to the result.
// Contact and about pages are about the salon itself: link them to the BeautySalon identity (app.vue), so Google
// connects them with its address, opening hours and map.
const identity = { '@id': `${abs('/').replace(/\/?$/, '/')}#identity` }
const aboutSalon = ['ContactPage', 'AboutPage'].includes(page.value.schemaType)
useSchemaOrg([defineWebPage({
  '@type': page.value.schemaType,
  'primaryImageOfPage': shareSource ? abs(shareSource) : undefined,
  'about': aboutSalon ? identity : undefined,
  'mainEntity': aboutSalon ? identity : undefined,
})])

// Home > (Alle behandelingen >) page. The last crumb is the current page, so it has no link.
// ponytail: derived from the URL; a deeper hierarchy would need a parent field in the frontmatter.
const crumbs = computed(() => {
  if (route.path === '/') return []
  const parent = route.path.startsWith('/alle-behandelingen/') ? [{ label: 'Alle behandelingen', to: '/alle-behandelingen' }] : []
  return [{ label: 'Home', icon: 'i-lucide-house', to: '/' }, ...parent, { label: page.value!.title }]
})
// Not on the homepage: an empty BreadcrumbList is invalid
if (crumbs.value.length) {
  useSchemaOrg([defineBreadcrumb({
    itemListElement: crumbs.value.map(c => ({ name: c.label, item: c.to })),
  })])
}
</script>

<template>
  <!-- No UContainer here: content components (app/components/content) set their own width, so the hero can go full-bleed -->
  <!-- id + tabindex: target of the skip link in app.vue (focus moves here, no visible ring on the container) -->
  <UMain
    id="main"
    tabindex="-1"
    class="focus:outline-none"
  >
    <UContainer
      v-if="crumbs.length"
      class="pt-4"
    >
      <UBreadcrumb :items="crumbs" />
    </UContainer>
    <ContentRenderer
      v-if="page"
      :value="page"
    />
  </UMain>
</template>
