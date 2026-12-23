<script setup lang="ts">
const { nearby, area } = useHomeFeed()
const map = ref(false)
</script>
<template>
  <section aria-labelledby="near" class="bg-white py-4 md:rounded-2xl">
    <div class="flex items-center justify-between px-4 mb-2">
      <h2 id="near" class="font-bold">کشف مکان‌های اطراف</h2>
      <div class="flex gap-3 text-sm font-bold text-primary"><button type="button" class="min-h-11 flex items-center gap-1" @click="map = true"><AppIcon name="location" :size="18" />نقشه</button><NuxtLink to="/explore" class="min-h-11 flex items-center">بیشتر</NuxtLink></div>
    </div>
    <div v-if="nearby.length" class="flex gap-3 overflow-x-auto snap-x px-4 pb-2"><HomePlaceCard v-for="p in nearby" :key="p.id" :place="p" /></div>
    <p v-else class="px-4 text-sm text-on-surface-variant">با این فیلترها مکانی در {{ area }} نیست.</p>
    <HomeDialog v-model="map" :title="`نقشهٔ ${area}`">
      <div class="relative h-64 overflow-hidden rounded-xl"><img src="/img/map.png" alt="" class="size-full object-cover">
        <NuxtLink v-for="p in nearby" :key="p.id" :to="`/p/${p.id}`" class="absolute rounded-full bg-primary px-2 py-1 text-xs text-white shadow-md" :style="{ left: p.x + '%', top: p.y + '%' }">{{ p.name }}</NuxtLink></div>
      <p class="mt-2 text-xs text-on-surface-variant">نمای شماتیک؛ موقعیت‌ها واقعی نیستند.</p>
    </HomeDialog>
  </section>
</template>
