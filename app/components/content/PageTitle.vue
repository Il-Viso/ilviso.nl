<script setup lang="ts">
withDefaults(defineProps<{
  /**
   * h1 at the top of a page without a hero banner; h2 for a section title
   * @defaultValue h2
   */
  tag?: 'h1' | 'h2'
  /** Smaller line under the title */
  subtitle?: string
  /**
   * Soft blue highlighter stroke behind the title. Off: `::page-title{:highlight="false"}`
   * Nuxt Studio reads the toggle's default from this tag (not from withDefaults) and leaves out values equal to it.
   * @defaultValue true
   */
  highlight?: boolean
}>(), { highlight: true })
</script>

<template>
  <UContainer class="pt-12 lg:pt-16 text-center">
    <component
      :is="tag ?? 'h2'"
      class="text-4xl sm:text-5xl lg:text-6xl text-primary text-balance"
    >
      <!-- Highlighter stroke behind the lower part of the words (replaces the old full-width pill).
           Inline + box-decoration-clone: it hugs the text and repeats on every line when the title wraps, so it works on every screen size. -->
      <span
        class="box-decoration-clone px-[0.4em]"
        :class="{ 'bg-no-repeat bg-linear-to-r from-primary-200/0 via-primary-200 to-primary-200/0 bg-size-[100%_0.3em] bg-position-[0_85%]': highlight }"
      >
        <slot mdc-unwrap="p" />
      </span>
    </component>
    <p
      v-if="subtitle"
      class="mt-3 mx-auto max-w-2xl text-lg sm:text-xl text-toned text-balance"
    >
      {{ subtitle }}
    </p>
  </UContainer>
</template>
