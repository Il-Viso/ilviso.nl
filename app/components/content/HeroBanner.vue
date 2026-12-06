<script setup lang="ts">
defineProps<{
  /** Background photo (≥ 1920 px wide); decorative, so no alt text */
  image: string
  /** Page title (h1) */
  title: string
  /** Main button, e.g. { label: "Maak een afspraak", to: "/contact" } */
  button?: { label: string, to: string }
  /** Short trust points under the button, e.g. { icon: 'i-lucide-badge-check', label: 'Aangesloten bij ANBOS' } */
  usps?: { icon: string, label: string }[]
}>()
</script>

<template>
  <!-- Below lg: photo as a block on top (cropped on the face), fading into white, text underneath.
       From lg: photo fills the section, text sits straight on it behind a white fade from the left (the photo is light and empty there). -->
  <section class="relative isolate pb-10 lg:flex lg:items-center lg:min-h-[43rem] lg:py-24">
    <NuxtImg
      :src="image"
      alt=""
      sizes="sm:100vw md:100vw lg:100vw xl:100vw 2xl:100vw"
      densities="x1"
      format="webp"
      :preload="{ fetchPriority: 'high' }"
      fetchpriority="high"
      class="block w-full h-72 sm:h-96 object-cover object-[68%_45%] lg:absolute lg:inset-0 lg:-z-20 lg:h-full lg:object-center"
    />
    <div
      aria-hidden="true"
      class="absolute inset-x-0 top-0 h-72 sm:h-96 bg-linear-to-t from-(--ui-bg) to-(--ui-bg)/0 to-35%
             lg:inset-0 lg:h-full lg:-z-10 lg:bg-linear-to-r lg:from-(--ui-bg) lg:from-25% lg:via-(--ui-bg)/70 lg:via-50% lg:to-(--ui-bg)/0 lg:to-75%"
    />
    <!-- relative: paints above the fade where it overlaps (-mt) on mobile -->
    <UContainer class="relative w-full -mt-8 lg:mt-0">
      <div class="max-w-xl">
        <h1 class="text-5xl sm:text-6xl lg:text-7xl text-highlighted text-balance">
          {{ title }}
        </h1>
        <p class="mt-4 text-lg text-toned">
          <slot mdc-unwrap="p" />
        </p>
        <!-- Same CTA style as the cta-banner: solid pill, arrow nudges on hover. Full width on phones. -->
        <UButton
          v-if="button"
          :to="button.to"
          :label="button.label"
          trailing-icon="i-lucide-arrow-right"
          size="xl"
          class="group mt-8 w-full sm:w-auto justify-center rounded-full px-10 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-[background-color,box-shadow]"
          :ui="{ trailingIcon: 'transition-transform motion-safe:group-hover:translate-x-1' }"
        />
        <ul
          v-if="usps?.length"
          class="mt-8 flex flex-col gap-3 text-sm font-medium text-highlighted"
        >
          <li
            v-for="usp in usps"
            :key="usp.label"
            class="flex items-center gap-2"
          >
            <span class="grid place-items-center size-8 shrink-0 rounded-full bg-primary-100 text-primary">
              <UIcon
                :name="usp.icon"
                class="size-4"
              />
            </span>
            {{ usp.label }}
          </li>
        </ul>
      </div>
    </UContainer>
  </section>
</template>
