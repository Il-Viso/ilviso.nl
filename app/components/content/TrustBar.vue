<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

// Trust points from content/business.yml (`trust`, editable in Nuxt Studio), e.g. "Aangesloten bij ANBOS"
const { data: business } = useNuxtData<BusinessCollectionItem>('business')
</script>

<template>
  <UContainer
    v-if="business?.trust?.length"
    class="pb-4"
  >
    <ul class="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-highlighted">
      <li
        v-for="item in business.trust"
        :key="item.label"
        class="flex items-center gap-2"
      >
        <span class="grid place-items-center size-8 shrink-0 rounded-full bg-primary-100 text-primary">
          <UIcon
            :name="item.icon"
            class="size-4"
          />
        </span>
        {{ item.label }}
      </li>
    </ul>
  </UContainer>
</template>
