<script setup lang="ts">
defineProps<{ only: 'places' | 'people'; compact?: boolean }>()
const { highlights, suggested, relations, toggle, area } = useHomeFeed()
const { showToast } = useToast()
const follow = (id: string, name: string) => { toggle(relations.value.following, id); showToast(`${name} دنبال شد`) }
</script>
<template>
  <section v-if="only === 'places'" class="bg-white p-4 md:rounded-2xl md:border md:border-outline-variant/60">
    <h2 class="font-bold mb-3">محبوب این هفته <span class="text-xs font-normal text-on-surface-variant">نزدیک {{ area }}</span></h2>
    <div class="flex gap-2" :class="compact ? 'overflow-x-auto snap-x pb-2' : 'flex-col'"><HomePlaceCard v-for="p in highlights" :key="p.id" :place="p" :row="!compact" /></div>
  </section>
  <section v-else-if="suggested.length" class="bg-surface-container-low p-4 md:rounded-2xl">
    <h2 class="font-bold mb-3">هم‌سلیقه‌های شما</h2>
    <ul class="flex gap-3" :class="compact ? 'overflow-x-auto snap-x pb-2' : 'flex-col'">
      <li v-for="u in suggested" :key="u.id" class="flex items-center gap-2 rounded-xl bg-white p-2" :class="compact && 'w-64 shrink-0 snap-start'">
        <img :src="u.avatar" alt="" class="size-11 rounded-full object-cover">
        <div class="min-w-0 flex-1"><p class="truncate text-sm font-bold">{{ u.name }}</p><p class="truncate text-xs text-on-surface-variant">{{ u.bio }}</p></div>
        <button type="button" class="min-h-11 rounded-full bg-primary px-3 text-xs font-bold text-white hover:bg-primary-container" @click="follow(u.id, u.name)">دنبال کردن</button>
      </li>
    </ul>
  </section>
</template>
