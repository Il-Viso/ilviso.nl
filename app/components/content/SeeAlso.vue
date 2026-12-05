<script setup lang="ts">
defineProps<{
  // Page to link to, e.g. /alle-behandelingen/medcos-ipl-ontharen
  to: string
  title: string
  // Small label above the title
  label?: string
  icon?: string
}>()
</script>

<template>
  <!-- Card linking to a closely related page, so visitors (and Google) see how two similar pages differ -->
  <UContainer class="py-4 lg:py-6 max-w-4xl">
    <UPageCard
      :to="to"
      :icon="icon ?? 'i-lucide-arrow-right'"
      variant="subtle"
      spotlight
      spotlight-color="primary"
    >
      <template #title>
        <span class="block text-xs font-semibold uppercase tracking-wide text-primary">{{ label ?? 'Lees ook' }}</span>
        <span class="text-lg">{{ title }}</span>
      </template>
      <template #description>
        <slot mdc-unwrap="p" />
      </template>
    </UPageCard>
  </UContainer>
</template>
