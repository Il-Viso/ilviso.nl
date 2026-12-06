<script setup lang="ts">
defineProps<{
  /** Section title (h2) */
  title?: string
}>()

// Minimark node: a string, or [tag, props, ...children]
type Node = string | [string, Record<string, unknown>, ...Node[]]
const text = (n: Node): string => typeof n === 'string' ? n : n.slice(2).map(c => text(c as Node)).join('')

// Every page in content/alle-behandelingen/ (not the overview itself), so a new treatment page shows up here without editing this list.
// Label + subtitle come from the page's first ::page-title (its h1), so the list matches what the visitor sees on the page; frontmatter title as fallback.
// transform runs on the server: only path/label/subtitle end up in the payload, not the page bodies
const { data: treatments } = await useAsyncData('treatment-list', () =>
  queryCollection('content')
    .where('path', 'LIKE', '/alle-behandelingen/%')
    .select('path', 'title', 'body')
    .all(), {
  transform: pages => pages
    .map((page) => {
      const heading = ((page.body?.value ?? []) as Node[]).find(n => Array.isArray(n) && n[0] === 'page-title') as Exclude<Node, string> | undefined
      return {
        path: page.path,
        label: (heading && text(heading).trim()) || page.title,
        subtitle: heading?.[1].subtitle as string | undefined,
      }
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'nl')),
})
</script>

<template>
  <UContainer
    v-if="treatments?.length"
    class="py-8 lg:py-12"
  >
    <h2
      v-if="title"
      class="mb-8 text-center text-4xl sm:text-5xl text-primary"
    >
      {{ title }}
    </h2>
    <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="item in treatments"
        :key="item.path"
      >
        <NuxtLink
          :to="item.path"
          class="group flex h-full items-start justify-between gap-3 rounded-xl bg-primary-100 px-5 py-4 font-medium text-highlighted transition-colors hover:bg-primary-200 focus-visible:outline-3 focus-visible:outline-primary"
        >
          <span>
            {{ item.label }}
            <span
              v-if="item.subtitle"
              class="block text-sm font-normal text-toned"
            >{{ item.subtitle }}</span>
          </span>
          <UIcon
            name="i-lucide-arrow-right"
            class="mt-0.5 size-5 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </NuxtLink>
      </li>
    </ul>
  </UContainer>
</template>
