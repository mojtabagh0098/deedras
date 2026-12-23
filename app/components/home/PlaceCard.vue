<script setup lang="ts">
import type { Place } from '~/data/home'
const props = defineProps<{ place: Place; row?: boolean }>()
const { mine, toggle } = useHomeFeed()
const { showToast } = useToast()
const saved = computed(() => mine.value.savedPlaces.includes(props.place.id))
const save = () => showToast(toggle(mine.value.savedPlaces, props.place.id) ? 'مکان ذخیره شد' : 'مکان از ذخیره‌ها حذف شد')
</script>
<template>
  <div class="relative flex rounded-xl bg-white transition-shadow duration-200 hover:shadow-soft" :class="row ? 'items-center gap-3 border border-outline-variant/60 p-2' : 'w-44 shrink-0 snap-start flex-col border border-outline-variant/60 overflow-hidden'">
    <img :src="place.image" alt="" :class="row ? 'size-14 rounded-lg object-cover shrink-0' : 'h-24 w-full object-cover'">
    <div class="min-w-0 flex-1" :class="row ? '' : 'p-2'">
      <NuxtLink :to="`/p/${place.id}`" class="block truncate text-sm font-bold after:absolute after:inset-0">{{ place.name }}</NuxtLink>
      <p class="truncate text-xs text-on-surface-variant">{{ place.category }} · {{ place.area }}</p>
      <p class="text-xs text-on-surface-variant"><span class="text-star">★</span> {{ fa(place.rating) }} ({{ fa(place.count) }}) · <span :class="place.open ? 'text-emerald-700' : 'text-error'">{{ place.open ? 'باز' : 'بسته' }}</span></p>
    </div>
    <button type="button" :aria-label="`ذخیرهٔ ${place.name}`" :aria-pressed="saved" class="relative z-10 size-11 grid place-items-center shrink-0 rounded-full" :class="[saved ? 'text-primary' : 'text-outline', row ? '' : 'absolute top-1 left-1 bg-white/90']" @click="save"><AppIcon name="bookmark" :size="20" /></button>
  </div>
</template>
