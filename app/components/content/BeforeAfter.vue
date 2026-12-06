<script setup lang="ts">
defineProps<{
  /** Section title (h2), e.g. "Resultaten" */
  title?: string
  /** One image per result; a before/after pair is usually one combined photo (as posted on Instagram). Only real client photos with permission, unedited. */
  items: {
    /** Image in public/images/resultaten/ */
    image: string
    /** What the photo shows, e.g. "Couperose op de wang: boven voor, onder na één behandeling" */
    alt: string
    /** Short text under the photo */
    caption?: string
  }[]
}>()
</script>

<template>
  <!-- Only photos of real clients who gave permission, unedited -->
  <section class="pb-8 lg:pb-12">
    <PageTitle v-if="title">
      {{ title }}
    </PageTitle>
    <UContainer class="mt-8 max-w-4xl">
      <ul
        class="grid gap-6"
        :class="items.length > 1 ? 'sm:grid-cols-2' : 'max-w-md mx-auto'"
      >
        <li
          v-for="item in items"
          :key="item.image"
        >
          <figure class="overflow-hidden rounded-3xl bg-elevated/50 ring ring-default">
            <NuxtImg
              :src="item.image"
              :alt="item.alt"
              sizes="sm:100vw md:50vw lg:450px"
              format="webp"
              loading="lazy"
              class="w-full"
            />
            <figcaption
              v-if="item.caption"
              class="px-5 py-4 text-sm text-toned"
            >
              {{ item.caption }}
            </figcaption>
          </figure>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
