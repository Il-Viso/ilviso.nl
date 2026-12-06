<script setup lang="ts">
defineProps<{
  /** Section title (h2) */
  title?: string
  /** Price groups, shown in 2 columns from md */
  groups: {
    /** Group title, e.g. "Gezichtsbehandelingen" */
    title: string
    /** Treatments with their price in euro (number, e.g. 65) */
    items: { name: string, price: number }[]
  }[]
}>()

const euro = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' })
</script>

<template>
  <UContainer class="py-8 lg:py-12 max-w-5xl">
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary"
    >
      {{ title }}
    </h2>
    <!-- ponytail: CSS columns, groups never split; 1 column on phones, 2 from md -->
    <div class="md:columns-2 gap-12">
      <section
        v-for="group in groups"
        :key="group.title"
        class="mb-8 break-inside-avoid"
      >
        <h3 class="mb-2 text-lg font-semibold text-primary">
          {{ group.title }}
        </h3>
        <dl>
          <div
            v-for="item in group.items"
            :key="item.name"
            class="flex items-baseline justify-between gap-4 border-b border-dashed border-default py-1.5"
          >
            <dt>{{ item.name }}</dt>
            <dd class="shrink-0 tabular-nums font-medium text-highlighted">
              {{ euro.format(item.price) }}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  </UContainer>
</template>
