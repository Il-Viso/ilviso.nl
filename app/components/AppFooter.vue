<script setup lang="ts">
const socials = [
  { label: 'Facebook', icon: 'i-lucide-facebook', to: 'https://facebook.com/ilvisopurmerend/' },
  { label: 'Instagram', icon: 'i-lucide-instagram', to: 'https://instagram.com/brendaemelli/' },
  { label: 'X (Twitter)', icon: 'i-lucide-twitter', to: 'https://twitter.com/viso_il' },
  { label: 'LinkedIn', icon: 'i-lucide-linkedin', to: 'https://linkedin.com/company/il-viso' },
]

const contact = [
  { label: '06 2454 8960', icon: 'i-lucide-phone', to: 'tel:0624548960' },
  { label: 'info@ilviso.nl', icon: 'i-lucide-mail', to: 'mailto:info@ilviso.nl' },
  {
    label: 'Schoonheidssalon Il Viso, Hunzebos 21, 1447 TW Purmerend',
    icon: 'i-lucide-map-pin',
    to: 'https://www.google.com/maps/search/?api=1&query=Schoonheidssalon%20Il%20Viso%2C%20Hunzebos%2021%2C%201447%20TW%20Purmerend',
  },
]

// The hubs from app/utils/navigation.ts + the site pages
const treatments = hubPages.map(({ label, to }) => ({ label, to }))
const pages = [
  { label: 'Over Il Viso', to: '/over-il-viso' },
  { label: 'Tarieven', to: '/tarieven' },
  { label: 'Contact', to: '/contact' },
  { label: 'Openingstijden', to: '/contact#openingstijden' },
]

// Mobile: "Behandelingen" stays collapsed until its title is tapped. From md the list is always visible.
const treatmentsOpen = ref(false)
</script>

<template>
  <!-- UFooter has empty flex-1 left/right slots that center the default slot: hide them so the grid spans the container -->
  <UFooter :ui="{ root: 'bg-primary-200', left: 'hidden', right: 'hidden', center: 'w-full' }">
    <!-- Mobile: one column, sections split by lines so it reads as one block. Tablet (md): 2 columns. Desktop (lg): 4. -->
    <div class="w-full grid text-sm max-md:divide-y max-md:divide-primary-300 md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-4">
      <!-- md:pt-9 = column title height (1.25rem) + its margin (mb-4), so the first rows line up -->
      <ul class="space-y-3 pb-5 md:pb-0 md:pt-9">
        <li
          v-for="item in contact"
          :key="item.to"
        >
          <ULink
            :to="item.to"
            :target="item.to.startsWith('http') ? '_blank' : undefined"
            class="flex items-center gap-3 text-default hover:text-primary"
          >
            <UIcon
              :name="item.icon"
              class="size-5 shrink-0"
            />
            <span class="max-w-60">{{ item.label }}<span
              v-if="item.to.startsWith('http')"
              class="sr-only"
            > (opent in nieuw tabblad)</span></span>
          </ULink>
        </li>
      </ul>

      <div>
        <h3 class="mb-4 font-semibold text-highlighted max-md:hidden">
          Behandelingen
        </h3>
        <button
          type="button"
          class="flex w-full items-center justify-between py-3 font-semibold text-highlighted md:hidden"
          :aria-expanded="treatmentsOpen"
          aria-controls="footer-behandelingen"
          @click="treatmentsOpen = !treatmentsOpen"
        >
          Behandelingen
          <UIcon
            name="i-lucide-chevron-down"
            class="size-5 transition-transform motion-reduce:transition-none"
            :class="{ 'rotate-180': treatmentsOpen }"
          />
        </button>
        <ul
          id="footer-behandelingen"
          class="pb-2 md:space-y-2 md:pb-0"
          :class="{ 'max-md:hidden': !treatmentsOpen }"
        >
          <li
            v-for="link in treatments"
            :key="link.to"
          >
            <!-- max-md:py-2: finger-sized rows on mobile -->
            <ULink
              :to="link.to"
              class="block text-default hover:text-primary max-md:py-2"
            >
              {{ link.label }}
            </ULink>
          </li>
        </ul>
      </div>

      <div class="py-3 md:py-0">
        <!-- Title hidden on mobile (the lines already group the links), still read by screen readers -->
        <h3 class="mb-4 font-semibold text-highlighted max-md:sr-only">
          Il Viso
        </h3>
        <ul class="md:space-y-2">
          <li
            v-for="link in pages"
            :key="link.to"
          >
            <ULink
              :to="link.to"
              class="block text-default hover:text-primary max-md:py-2"
            >
              {{ link.label }}
            </ULink>
          </li>
        </ul>
      </div>

      <div class="pt-5 md:pt-0">
        <h3 class="mb-4 font-semibold text-highlighted">
          Volg ons
        </h3>
        <!-- size xl = 44px buttons: big enough to tap -->
        <div class="flex flex-wrap gap-3">
          <UButton
            v-for="social in socials"
            :key="social.to"
            :to="social.to"
            :icon="social.icon"
            :aria-label="`${social.label} (opent in nieuw tabblad)`"
            target="_blank"
            size="xl"
            class="rounded-full"
          />
        </div>
      </div>
    </div>
  </UFooter>
</template>
