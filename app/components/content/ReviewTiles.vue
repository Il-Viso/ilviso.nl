<script setup lang="ts">
defineProps<{
  /** Section title (h2), e.g. "Wat klanten zeggen" */
  title?: string
  /** Link to all reviews (Google Maps) */
  link?: string
}>()

// Hand-copied Google reviews from content/reviews.yml (editable in Nuxt Studio). 3 are shown: first the ones tagged
// with this page (`treatments`), then the rest in file order.
const path = useRoute().path.replace(/(.)\/+$/, '$1')
const { data: all } = await useAsyncData('reviews', async () => (await queryCollection('reviews').first())?.reviews ?? [])
const reviews = computed(() => {
  const list = all.value ?? []
  const forPage = list.filter(r => r.treatments?.includes(path))
  return [...forPage, ...list.filter(r => !forPage.includes(r))].slice(0, 3)
})
</script>

<template>
  <UContainer
    v-if="reviews?.length"
    class="py-8 lg:py-12"
  >
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary"
    >
      {{ title }}
    </h2>
    <ul class="grid gap-5 md:grid-cols-3">
      <li
        v-for="(review, i) in reviews"
        :key="i"
        class="flex flex-col gap-3 rounded-2xl bg-default p-6 shadow-md ring ring-default"
      >
        <p
          role="img"
          :aria-label="`${review.rating} van 5 sterren`"
          class="text-xl tracking-wider"
        >
          <span
            v-for="n in 5"
            :key="n"
            :class="n <= review.rating ? 'text-amber-600' : 'text-neutral-400'"
          >★</span>
        </p>
        <blockquote class="line-clamp-4 text-toned">
          {{ review.text }}
        </blockquote>
        <p class="mt-auto font-semibold text-highlighted">
          — {{ review.name }}
        </p>
      </li>
    </ul>
  </UContainer>
</template>
