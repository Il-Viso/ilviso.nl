<script setup lang="ts">
defineProps<{
  // Either a local file in public/ (src) or a YouTube video id (youtube)
  src?: string
  youtube?: string
  title: string
}>()
</script>

<template>
  <UContainer class="py-8 lg:py-12 max-w-4xl">
    <video
      v-if="src"
      :src="src"
      :aria-label="title"
      controls
      playsinline
      preload="metadata"
      class="w-full rounded-2xl bg-inverted"
    />
    <!-- Facade from @nuxt/scripts: YouTube (no-cookie) only loads after a click -->
    <ScriptYouTubePlayer
      v-else-if="youtube"
      :video-id="youtube"
      :root-attrs="{ class: 'w-full rounded-2xl overflow-hidden', 'aria-label': title }"
    />
  </UContainer>
</template>
