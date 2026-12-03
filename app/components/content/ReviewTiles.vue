<script setup lang="ts">
defineProps<{
  title?: string
  link?: string
}>()

// Hand-copied Google reviews from content/reviews.yml (editable in Nuxt Studio); the top 3 in the file are shown
const { data: reviews } = await useAsyncData('reviews', async () => {
  const file = await queryCollection('reviews').first()
  return file?.reviews.slice(0, 3) ?? []
})
</script>

<template>
  <UContainer
    v-if="reviews?.length"
    class="py-8 lg:py-12"
  >
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary-600"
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
            :class="n <= review.rating ? 'text-amber-400' : 'text-neutral-300'"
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
