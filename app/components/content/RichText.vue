<script setup lang="ts">
defineProps<{
  /** Optional photo beside the text; without it the text is centered */
  image?: string
  /** What the photo shows (who/what/action), not search terms */
  alt?: string
  /**
   * Side of the photo from lg (above the text on mobile)
   * @defaultValue right
   */
  imagePosition?: 'left' | 'right'
  /** Buttons under the text: first solid, the rest outline (e.g. "Afspraak maken" + "Tarieven") */
  buttons?: { label: string, to: string }[]
  /** Lead text: a size larger, for an intro paragraph (`::rich-text{lead}` in Markdown) */
  lead?: boolean
  /**
   * Image is visible on load (first block under the page title): load it right away with high priority
   * instead of lazy, so it isn't late as the page's largest image (LCP). Set on one rich-text per page at most.
   */
  priority?: boolean
}>()
</script>

<template>
  <!-- Without an image the text is centered, as on the old site -->
  <UContainer
    class="py-8 lg:py-12"
    :class="image ? 'grid lg:grid-cols-2 gap-8 lg:gap-12 items-start' : 'max-w-4xl text-center'"
  >
    <div :class="{ 'text-lg sm:text-xl [&_p]:leading-relaxed': lead }">
      <slot />
      <div
        v-if="buttons?.length"
        class="mt-8 flex flex-wrap gap-4"
        :class="{ 'justify-center': !image }"
      >
        <UButton
          v-for="(button, i) in buttons"
          :key="button.to"
          :to="button.to"
          :label="button.label"
          :variant="i === 0 ? 'solid' : 'outline'"
          size="xl"
          class="rounded-full px-10 max-sm:flex-1 max-sm:justify-center"
        />
      </div>
    </div>
    <!-- Image above the text on mobile; beside it (imagePosition) from lg -->
    <NuxtImg
      v-if="image"
      :src="image"
      :alt="alt ?? ''"
      sizes="lg:100vw xl:600px"
      format="webp"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :preload="priority ? { fetchPriority: 'high' } : false"
      class="w-full rounded-[0_5rem_3rem_5rem] order-first"
      :class="{ 'lg:order-last': imagePosition !== 'left' }"
    />
  </UContainer>
</template>
