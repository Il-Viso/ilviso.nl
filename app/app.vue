<script setup lang="ts">
import { nl } from '@nuxt/ui/locale'
</script>

<template>
  <UApp :locale="nl">
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </UApp>
</template>
