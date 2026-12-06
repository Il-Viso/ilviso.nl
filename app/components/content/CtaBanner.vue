<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

defineProps<{
  /** Band title (h2), e.g. "Klaar om aan je huid te werken?" */
  title: string
  /** Main button (white pill); a "Bel …" button with the number from business.yml is added automatically */
  button: { label: string, to: string }
}>()

// Second, quieter option: call directly. Number from content/business.yml (fetched by app.vue).
const { data: business } = useNuxtData<BusinessCollectionItem>('business')
const tel = computed(() => business.value?.telephone.replace(/[^+\d]/g, ''))
const phone = computed(() => business.value?.telephone.replace(/^\+31\s*/, '0'))
</script>

<template>
  <!-- Full-bleed blue band. primary-700, not brand viso-600: white text on #0089d0 fails WCAG AA (3.8:1). -->
  <section class="bg-primary-700 py-14 lg:py-20 text-center text-inverted">
    <UContainer>
      <h2 class="text-5xl sm:text-6xl">
        {{ title }}
      </h2>
      <p class="mt-3 text-lg">
        <slot mdc-unwrap="p" />
      </p>
      <!-- Primary: solid white pill with an arrow that nudges on hover. Secondary: outlined phone button. Full width on phones. -->
      <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <UButton
          :to="button.to"
          :label="button.label"
          trailing-icon="i-lucide-arrow-right"
          color="neutral"
          size="xl"
          class="group w-full sm:w-auto justify-center rounded-full px-10 py-4 text-lg font-semibold bg-default text-primary shadow-lg hover:bg-primary-50 active:bg-primary-100 transition-[background-color,box-shadow] hover:shadow-xl"
          :ui="{ trailingIcon: 'transition-transform motion-safe:group-hover:translate-x-1' }"
        />
        <UButton
          v-if="tel"
          :to="`tel:${tel}`"
          :label="`Bel ${phone}`"
          icon="i-lucide-phone"
          color="neutral"
          variant="outline"
          size="xl"
          class="w-full sm:w-auto justify-center rounded-full px-8 py-4 text-lg bg-transparent text-inverted ring-2 ring-(--ui-bg)/60 hover:bg-(--ui-bg)/10 active:bg-(--ui-bg)/15"
        />
      </div>
    </UContainer>
  </section>
</template>
