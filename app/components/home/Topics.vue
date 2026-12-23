<script setup lang="ts">
import { topics } from '~/data/home'
</script>
<template>
  <section class="bg-white p-4 md:rounded-2xl">
    <h2 class="mb-3 font-bold">موضوعات محبوب</h2>
    <div class="flex flex-wrap gap-2"><NuxtLink v-for="t in topics" :key="t" :to="{ path: '/explore', query: { topic: t } }" class="rounded-full bg-surface-container-low px-3 py-2 text-xs text-on-surface-variant hover:bg-primary hover:text-white">{{ t }}</NuxtLink></div>
  </section>
</template>
