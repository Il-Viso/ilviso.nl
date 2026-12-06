<script setup lang="ts">
const props = defineProps<{
  /** Photo tiles linking to a page; each tile keeps its photo's own aspect ratio */
  items: {
    /** Photo, cropped to the tile shape you want */
    image: string
    /** Tile title (h3) */
    title: string
    /** Smaller line above the title, e.g. "MedCos IPL" */
    subtitle?: string
    /** Page to link to */
    to: string
    /**
     * Side of the title and the "Bekijk behandeling" button
     * @defaultValue left
     */
    align?: 'left' | 'right'
  }[]
  /**
   * Columns from lg. 2 suits 4 tiles, e.g. the treatments of one device.
   * @defaultValue 3
   */
  columns?: 2 | 3
}>()

// One schema.org Service per tile, provided by the BeautySalon identity (app.vue).
// Plain nodes, not defineService(): that gives every service the same @id and copies this page's description into each.
// nuxt-schema-org dedupes by the #fragment only, so the fragment must be unique per service.
// Intrinsic [width, height] per image (modules/image-sizes.ts): sets the tile's aspect ratio before the lazy image loads
const sizes = useAppConfig().imageSizes as Record<string, [number, number]> | undefined
const abs = useAbsoluteUrl()
const home = abs('/').replace(/\/?$/, '/')
useSchemaOrg(props.items.map(item => ({
  '@type': 'Service',
  '@id': `${abs(item.to)}#service-${item.to.split('/').pop()}`,
  'name': [item.subtitle, item.title].filter(Boolean).join(' '),
  'url': abs(item.to),
  'image': abs(item.image),
  'provider': { '@id': `${home}#identity` },
})))
</script>

<template>
  <UContainer class="py-8 lg:py-12">
    <!-- ponytail: CSS-columns masonry; each image keeps its own aspect ratio and items fill column by column -->
    <ul
      class="columns-1 sm:columns-2 gap-5"
      :class="{ 'lg:columns-3': columns !== 2, 'max-w-5xl mx-auto': columns === 2 }"
    >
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
            :sizes="columns === 2 ? 'sm:100vw lg:50vw xl:500px' : 'sm:100vw lg:50vw xl:400px'"
            format="webp"
            loading="lazy"
            class="w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
          <!-- Dark fade behind the title: white text stays readable on light photos too -->
          <div
            aria-hidden="true"
            class="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-black/70 via-black/50 via-60% to-black/0"
          />
          <!-- Text sits on a photo, so white + shadow instead of a theme token -->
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
          <!-- Visible "this is a link" cue; the whole tile is the link -->
          <span
            aria-hidden="true"
            class="absolute bottom-4 inline-flex items-center gap-1.5 rounded-full bg-default/90 px-4 py-2 text-sm font-semibold text-primary shadow-md transition-colors group-hover:bg-default"
            :class="item.align === 'right' ? 'right-4' : 'left-4'"
          >
            Bekijk behandeling
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
            />
          </span>
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>
