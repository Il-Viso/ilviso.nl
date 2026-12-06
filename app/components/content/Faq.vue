<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

defineProps<{
  /** Section title (h2), e.g. "Veelgestelde vragen over IPL huidverjonging" */
  title?: string
  /** Optional photo beside the questions (from lg), like ::rich-text; below the questions on mobile */
  image?: string
  /** What the photo shows (who/what/action), not search terms */
  alt?: string
  /**
   * Side of the photo from lg
   * @defaultValue right
   */
  imagePosition?: 'left' | 'right'
}>()

// "Staat je vraag er niet tussen?" card under the questions: call, WhatsApp (if a number is set) or make an appointment.
// The WhatsApp message names the page's treatment (its short title), so Brenda knows what it's about.
const { data: business } = useNuxtData<BusinessCollectionItem>('business')
const path = useRoute().path.replace(/(.)\/+$/, '$1')
const { data: page } = useNuxtData<{ title?: string }>(`page-${path}`)
const digits = (n?: string) => n?.replace(/[^+\d]/g, '')
const tel = computed(() => digits(business.value?.telephone))
const phone = computed(() => business.value?.telephone.replace(/^\+31\s*/, '0'))
const whatsapp = computed(() => {
  const n = digits(business.value?.whatsapp)?.replace('+', '')
  const text = `Hoi Brenda, ik heb een vraag over ${page.value?.title ?? 'een behandeling'}.`
  return n && `https://wa.me/${n}?text=${encodeURIComponent(text)}`
})
</script>

<template>
  <!-- One card with all :::faq-item questions, separated by lines -->
  <section class="pb-8 lg:pb-12">
    <PageTitle
      v-if="title"
      :highlight="false"
    >
      {{ title }}
    </PageTitle>
    <UContainer
      class="mt-8 lg:mt-12"
      :class="image ? 'grid gap-8 lg:gap-12 items-start lg:grid-cols-[3fr_2fr]' : 'max-w-4xl'"
    >
      <div class="space-y-6">
        <div class="rounded-3xl bg-elevated/50 ring ring-default px-6 py-2 sm:px-10 sm:py-4 divide-y divide-default">
          <slot />
        </div>
        <div class="rounded-3xl bg-primary-50 ring ring-primary-200 px-6 py-6 sm:px-10 sm:py-8">
          <p class="text-lg font-semibold text-highlighted">
            Staat je vraag er niet tussen?
          </p>
          <p class="mt-1 text-toned">
            Stel hem gerust: bel, stuur een WhatsApp-bericht of maak een afspraak voor een persoonlijk advies.
          </p>
          <div class="mt-5 flex flex-wrap gap-3">
            <UButton
              v-if="tel"
              :to="`tel:${tel}`"
              :label="`Bel ${phone}`"
              icon="i-lucide-phone"
              class="rounded-full px-6 max-sm:flex-1 max-sm:justify-center"
            />
            <UButton
              v-if="whatsapp"
              :to="whatsapp"
              target="_blank"
              label="WhatsApp"
              aria-label="WhatsApp (opent in nieuw tabblad)"
              icon="i-lucide-message-circle"
              variant="outline"
              class="rounded-full px-6 max-sm:flex-1 max-sm:justify-center"
            />
            <UButton
              to="/contact"
              label="Afspraak maken"
              trailing-icon="i-lucide-arrow-right"
              variant="ghost"
              class="rounded-full px-6 max-sm:w-full max-sm:justify-center"
            />
          </div>
        </div>
      </div>
      <!-- Below the questions on mobile (they come first); sticky from lg, so the photo stays in view while reading -->
      <NuxtImg
        v-if="image"
        :src="image"
        :alt="alt ?? ''"
        sizes="lg:100vw xl:500px"
        format="webp"
        loading="lazy"
        class="w-full rounded-[0_5rem_3rem_5rem] lg:sticky lg:top-[calc(var(--ui-header-height)+2rem)]"
        :class="{ 'lg:order-first': imagePosition === 'left' }"
      />
    </UContainer>
  </section>
</template>
