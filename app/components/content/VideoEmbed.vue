<script setup lang="ts">
const props = defineProps<{
  /** Local video file in public/videos/ (or use youtube) */
  src?: string
  /** YouTube video id (the part after watch?v=), instead of src */
  youtube?: string
  /** Name of the video, read out by screen readers and used for Google video results */
  title: string
  /** For Google video results: when the video was first published (YYYY-MM-DD). The schema.org VideoObject is only added when this is set. */
  uploadDate?: string
  /** For Google video results: one sentence about the video */
  description?: string
  /** Still image shown before playing (needed with src for Google video results) */
  poster?: string
  /** Spoken language when it isn't Dutch, e.g. "en" */
  lang?: string
}>()

const abs = useAbsoluteUrl()
// Files in public/ need the app base (/ilviso.nl/ on GitHub Pages without custom domain); <video> doesn't add it
const withBase = (path?: string) => path && useRuntimeConfig().app.baseURL + path.replace(/^\//, '')
const thumbnail = props.youtube ? `https://i.ytimg.com/vi/${props.youtube}/hqdefault.jpg` : props.poster && abs(props.poster)
if (props.uploadDate && thumbnail) {
  useSchemaOrg([defineVideo({
    name: props.title,
    description: props.description || props.title,
    thumbnailUrl: thumbnail,
    uploadDate: props.uploadDate,
    inLanguage: props.lang,
    ...(props.youtube
      ? { embedUrl: `https://www.youtube-nocookie.com/embed/${props.youtube}` }
      : { contentUrl: abs(props.src!) }),
  })])
}
</script>

<template>
  <UContainer class="py-8 lg:py-12 max-w-4xl">
    <video
      v-if="src"
      :src="withBase(src)"
      :poster="withBase(poster)"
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
