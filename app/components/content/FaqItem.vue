<script setup lang="ts">
defineProps<{
  /** The question (h3), e.g. "Hoe lang duurt een behandeling?" */
  question: string
  /** Expanded on load (set it on the first question) */
  open?: boolean
}>()
</script>

<template>
  <!-- ponytail: native <details> instead of UAccordion. UAccordion renders the question in a <div>; here it is an <h3>
       (Google can pick it up for "Mensen vragen ook"), closed answers stay in the HTML, and it works without JS. -->
  <details
    :open="open"
    class="group"
  >
    <summary class="flex cursor-pointer list-none items-center gap-4 py-6 sm:py-7 [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md">
      <h3 class="flex-1 text-base sm:text-lg font-semibold text-highlighted">
        {{ question }}
      </h3>
      <UIcon
        name="i-lucide-chevron-down"
        class="size-5 shrink-0 text-muted transition-transform duration-200 motion-reduce:transition-none group-open:rotate-180"
      />
    </summary>
    <div class="pb-7 sm:pb-8 text-toned [&_p]:leading-relaxed *:first:mt-0 *:last:mb-0">
      <slot />
    </div>
  </details>
</template>
