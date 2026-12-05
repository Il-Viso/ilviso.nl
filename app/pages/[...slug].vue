<script setup lang="ts">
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

// `seo` = the optional SEO title/description fields in Nuxt Studio's page settings
useSeoMeta({
  title: page.value.seo?.title || page.value.title,
  description: page.value.seo?.description || page.value.description,
})

// Merges into the WebPage node nuxt-schema-org adds (its name/description come from the SEO meta above)
useSchemaOrg([defineWebPage({ '@type': page.value.schemaType })])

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
  <UMain>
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
