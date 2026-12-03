<script setup lang="ts">
const props = defineProps<{
  items: {
    image: string
    title: string
    subtitle?: string
    to: string
    align?: 'left' | 'right'
  }[]
}>()

// One schema.org Service per tile, provided by the BeautySalon identity (app.vue).
// Plain nodes, not defineService(): that gives every service the same @id and copies this page's description into each.
// nuxt-schema-org dedupes by the #fragment only, so the fragment must be unique per service.
const site = useSiteConfig()
// Intrinsic [width, height] per image (modules/image-sizes.ts): sets the tile's aspect ratio before the lazy image loads
const sizes = useAppConfig().imageSizes as Record<string, [number, number]> | undefined
const abs = (path: string) => new URL(path, site.url).href
useSchemaOrg(props.items.map(item => ({
  '@type': 'Service',
  '@id': `${abs(item.to)}#service-${item.to.split('/').pop()}`,
  'name': [item.subtitle, item.title].filter(Boolean).join(' '),
  'url': abs(item.to),
  'image': abs(item.image),
  'provider': { '@id': abs('/#identity') },
})))
</script>

<template>
  <UContainer class="py-8 lg:py-12">
    <!-- ponytail: CSS-columns masonry; each image keeps its own aspect ratio and items fill column by column -->
    <ul class="columns-1 sm:columns-2 lg:columns-3 gap-5">
      <li
        v-for="item in items"
        :key="item.to"
        class="mb-5 break-inside-avoid"
      >
        <NuxtLink
          :to="item.to"
          class="group relative block overflow-hidden"
        >
          <NuxtImg
            :src="item.image"
            alt=""
            :width="sizes?.[item.image]?.[0]"
            :height="sizes?.[item.image]?.[1]"
            sizes="sm:100vw lg:50vw xl:400px"
            format="webp"
            loading="lazy"
            class="w-full transition-transform duration-500 group-hover:scale-105"
          />
          <!-- Text sits on a photo in both color modes, so white + shadow instead of a theme token -->
          <div
            class="absolute inset-x-0 top-0 p-5 text-white text-shadow-lg"
            :class="{ 'text-right': item.align === 'right' }"
          >
            <!-- One heading for the whole text; the subtitle is only styled smaller -->
            <h3 class="text-2xl lg:text-3xl font-bold leading-tight">
              <span
                v-if="item.subtitle"
                class="block text-lg font-normal"
              >{{ item.subtitle }}</span>
              {{ item.title }}
            </h3>
          </div>
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>
