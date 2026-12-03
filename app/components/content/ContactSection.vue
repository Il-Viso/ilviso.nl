<script setup lang="ts">
import type { BusinessCollectionItem } from '@nuxt/content'

// Contact details + opening hours from content/business.yml, already fetched by app.vue for the schema.org identity
const { data: business } = useNuxtData<BusinessCollectionItem>('business')

const days = [
  ['Monday', 'Maandag'], ['Tuesday', 'Dinsdag'], ['Wednesday', 'Woensdag'], ['Thursday', 'Donderdag'],
  ['Friday', 'Vrijdag'], ['Saturday', 'Zaterdag'], ['Sunday', 'Zondag'],
] as const
const hours = computed(() => days.map(([en, nl]) => {
  const day = business.value?.openingHours.find(h => h.dayOfWeek === en)
  return { day: nl, time: day ? `${day.opens} – ${day.closes}` : 'Gesloten' }
}))

const address = computed(() => business.value && `${business.value.name}, ${business.value.address.streetAddress}, ${business.value.address.postalCode} ${business.value.address.addressLocality}`)
// tel: link from the international number, e.g. +31 6 2454 8960 → +31624548960
const tel = computed(() => business.value?.telephone.replace(/[^+\d]/g, ''))
// Dutch display format: +31 6 2454 8960 → 06 2454 8960
const phone = computed(() => business.value?.telephone.replace(/^\+31\s*/, '0'))

// Google Maps only loads after a click (no third-party cookies before consent)
const showMap = ref(false)

</script>

<template>
  <!-- h2 in sans: font-sans!/font-semibold! because the script-font rule for h1/h2 in main.css is unlayered -->
  <UContainer
    v-if="business"
    class="py-8 lg:py-12 grid gap-12 lg:grid-cols-2"
  >
    <div class="space-y-8">
      <section>
        <h2 class="mb-3 text-lg font-sans! font-semibold! text-highlighted">
          Contactgegevens
        </h2>
        <ul class="space-y-3">
          <li class="flex gap-3">
            <UIcon
              name="i-lucide-map-pin"
              class="size-5 shrink-0 text-primary"
            />
            <address class="not-italic">
              {{ business.name }}<br>
              {{ business.address.streetAddress }}<br>
              {{ business.address.postalCode }} {{ business.address.addressLocality }}
            </address>
          </li>
          <li>
            <ULink
              :to="`tel:${tel}`"
              class="flex gap-3 text-default hover:text-primary"
            >
              <UIcon
                name="i-lucide-phone"
                class="size-5 shrink-0 text-primary"
              />
              {{ phone }}
            </ULink>
          </li>
          <li>
            <ULink
              :to="`mailto:${business.email}`"
              class="flex gap-3 text-default hover:text-primary"
            >
              <UIcon
                name="i-lucide-mail"
                class="size-5 shrink-0 text-primary"
              />
              {{ business.email }}
            </ULink>
          </li>
        </ul>
      </section>

      <section id="openingstijden">
        <h2 class="mb-3 text-lg font-sans! font-semibold! text-highlighted">
          Openingstijden
        </h2>
        <dl class="grid grid-cols-[8rem_1fr] gap-y-1.5 max-w-xs">
          <template
            v-for="row in hours"
            :key="row.day"
          >
            <dt>{{ row.day }}</dt>
            <dd
              class="tabular-nums"
              :class="{ 'text-muted': row.time === 'Gesloten' }"
            >
              {{ row.time }}
            </dd>
          </template>
        </dl>
      </section>

      <div class="aspect-[4/3] overflow-hidden rounded-2xl bg-elevated">
        <iframe
          v-if="showMap"
          :src="`https://maps.google.com/maps?q=${encodeURIComponent(address!)}&hl=nl&z=15&output=embed`"
          title="Kaart: Schoonheidssalon Il Viso in Purmerend"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="size-full border-0"
        />
        <div
          v-else
          class="flex size-full flex-col items-center justify-center gap-4 p-6 text-center"
        >
          <UIcon
            name="i-lucide-map"
            class="size-10 text-primary"
          />
          <p class="text-sm text-muted">
            De kaart wordt geladen van Google Maps. Google kan daarbij cookies plaatsen.
          </p>
          <UButton
            label="Kaart tonen"
            icon="i-lucide-map-pin"
            class="rounded-full"
            @click="showMap = true"
          />
        </div>
      </div>
    </div>

    <section>
      <h2 class="mb-3 text-lg font-sans! font-semibold! text-highlighted">
        Contactformulier
      </h2>
      <!-- ContactForm is client-only (@vueform/nuxt registers its components on the client); skeleton during SSR -->
      <ClientOnly>
        <ContactForm :to="business.email" />
        <template #fallback>
          <USkeleton class="h-[28rem] w-full" />
        </template>
      </ClientOnly>
    </section>
  </UContainer>
</template>
