<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

const props = defineProps<{
  /** Section title (h2), e.g. "Zo verloopt je eerste bezoek" */
  title?: string
  /** Steps, numbered automatically. Leave empty for the shared "first visit" steps (visitSteps in business.yml). */
  items?: {
    title: string
    text?: string
  }[]
}>()

const { data: business } = useNuxtData<BusinessCollectionItem>('business')
const steps = computed(() => props.items ?? business.value?.visitSteps ?? [])
</script>

<template>
  <UContainer class="py-8 lg:py-12">
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary"
    >
      {{ title }}
    </h2>
    <!-- ponytail: no flex-wrap on purpose. Column (arrows down) below lg, one row (arrows right) from lg: all tiles wrap or none do. -->
    <ol class="flex flex-col lg:flex-row items-stretch gap-3">
      <template
        v-for="(item, i) in steps"
        :key="item.title"
      >
        <li
          v-if="i > 0"
          aria-hidden="true"
          class="flex shrink-0 items-center justify-center"
        >
          <UIcon
            name="i-lucide-arrow-right"
            class="size-7 text-primary rotate-90 lg:rotate-0"
          />
        </li>
        <li class="flex flex-1 basis-0 items-start gap-5 rounded-2xl bg-default p-6 shadow-md ring ring-default">
          <span
            aria-hidden="true"
            class="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-100 text-2xl font-semibold text-primary"
          >
            {{ i + 1 }}
          </span>
          <div>
            <h3 class="mt-1 text-lg font-semibold leading-tight text-highlighted">
              {{ item.title }}
            </h3>
            <p
              v-if="item.text"
              class="mt-2 text-sm text-toned"
            >
              {{ item.text }}
            </p>
          </div>
        </li>
      </template>
    </ol>
  </UContainer>
</template>
