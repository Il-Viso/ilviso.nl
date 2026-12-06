<script setup lang="ts">
defineProps<{
  /** Section title (h2) */
  title?: string
  /** Link tiles with an icon */
  items: {
    /** Lucide icon, e.g. i-lucide-sparkles */
    icon: string
    title: string
    /** Page to link to, e.g. /alle-behandelingen/microdermabrasie */
    to: string
  }[]
}>()
</script>

<template>
  <UContainer class="py-8 lg:py-12">
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary"
    >
      {{ title }}
    </h2>
    <!-- ponytail: native CSS scroll-snap carousel on mobile (no JS), grid from md up -->
    <!-- From lg all tiles share one row (any count), so 5 tiles don't leave an empty 6th column -->
    <ul class="-mx-4 sm:-mx-6 px-4 sm:px-6 scroll-px-4 sm:scroll-px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-none lg:grid-flow-col lg:auto-cols-fr md:overflow-visible md:pb-0">
      <li
        v-for="item in items"
        :key="item.title"
        class="w-2/5 sm:w-1/4 shrink-0 snap-start md:w-auto"
      >
        <NuxtLink
          :to="item.to"
          class="group flex h-full flex-col items-center gap-3 rounded-2xl bg-primary-200 p-5 text-center transition-colors hover:bg-primary-300 focus-visible:outline-3 focus-visible:outline-primary"
        >
          <UIcon
            :name="item.icon"
            class="size-10 text-primary motion-safe:transition-transform motion-safe:group-hover:scale-110"
          />
          <h3 class="font-medium leading-tight text-highlighted">
            {{ item.title }}
          </h3>
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>
