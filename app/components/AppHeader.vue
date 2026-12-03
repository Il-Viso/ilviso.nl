<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

// Three items in sight: the dropdown groups the treatments by what the visitor wants (the three hub pages),
// the logo is the way home. Individual treatments are reached through the hubs and "Alle behandelingen".
const items: NavigationMenuItem[] = [
  { label: 'Behandelingen', children: hubPages }, // app/utils/navigation.ts
  { label: 'Tarieven', to: '/tarieven' },
  { label: 'Over Il Viso', to: '/over-il-viso' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <!-- One row on desktop: logo left, menu, phone right. Height = --ui-header-height (main.css). -->
  <UHeader
    title="Il Viso"
    :ui="{
      root: 'bg-default border-b border-primary-600',
      container: 'h-16 lg:h-24',
    }"
  >
    <template #title>
      <img
        src="/logo.png"
        alt="Il Viso"
        width="243"
        height="108"
        class="h-11 lg:h-20 w-auto"
      >
    </template>

    <!-- Left and right are lg:flex-1 (Nuxt UI default), so the menu sits in the exact center of the header.
         The dropdown panel is 24rem wide, left-aligned under "Behandelingen": wider than the menu, narrower than the grid. -->
    <UNavigationMenu
      :items="items"
      :ui="{
        link: 'text-base',
        viewportWrapper: 'start-0 w-96',
        childList: 'grid-cols-1 gap-1 p-3',
        childLink: 'gap-3 px-3 py-2.5',
        childLinkIcon: 'size-6 text-primary',
        childLinkLabel: 'text-base font-medium text-highlighted',
        childLinkDescription: 'text-sm',
      }"
    />

    <template #right>
      <ULink
        to="tel:0624548960"
        class="hidden lg:flex items-center gap-3 text-sm text-primary"
      >
        <UIcon
          name="i-lucide-phone"
          class="size-6"
        />
        <span>
          <strong class="block">Afspraak maken</strong>
          06 2454 8960
        </span>
      </ULink>
      <UButton
        to="tel:0624548960"
        icon="i-lucide-phone"
        color="primary"
        variant="ghost"
        aria-label="Bel 06 2454 8960"
        class="lg:hidden"
      />
    </template>

    <template #body>
      <!-- Mobile menu: larger text and taller rows, easy to tap -->
      <UNavigationMenu
        :items="items"
        orientation="vertical"
        :ui="{
          link: 'text-lg py-3',
          linkTrailingIcon: 'size-6',
          childLink: 'text-base py-2.5 gap-3',
          childLinkIcon: 'size-6',
        }"
      />
    </template>
  </UHeader>
</template>
