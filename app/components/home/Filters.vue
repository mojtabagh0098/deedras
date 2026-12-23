<script setup lang="ts">
import { topics } from '~/data/home'
const open = defineModel<boolean>({ required: true })
const { filters } = useHomeFeed()
const draft = ref(defaultFilters())
watch(open, v => { if (v) draft.value = { ...filters.value } })
const apply = () => { filters.value = { ...draft.value }; open.value = false }
const reset = () => { draft.value = defaultFilters(); apply() }
</script>
<template>
  <HomeDialog v-model="open" title="فیلتر و مرتب‌سازی">
    <form class="flex flex-col gap-4" @submit.prevent="apply">
      <label class="text-sm font-bold">مرتب‌سازی<select v-model="draft.sort" class="mt-1 block w-full rounded-xl border border-outline-variant p-3 font-normal"><option value="relevant">مرتبط‌ترین</option><option value="new">جدیدترین</option><option value="popular">مفیدترین</option><option value="rating">امتیاز مکان</option></select></label>
      <label class="text-sm font-bold">سقف هزینهٔ هر نفر: {{ fa(draft.maxPrice) }} هزار تومان<input v-model.number="draft.maxPrice" type="range" min="100" max="1000" step="50" class="mt-2 block w-full accent-primary"></label>
      <label class="text-sm font-bold">موضوع<select v-model="draft.topic" class="mt-1 block w-full rounded-xl border border-outline-variant p-3 font-normal"><option value="">همه</option><option v-for="t in topics" :key="t">{{ t }}</option></select></label>
      <label class="flex min-h-11 items-center gap-2 text-sm"><input v-model="draft.openOnly" type="checkbox" class="size-5 accent-primary">فقط مکان‌های باز</label>
      <div class="grid grid-cols-2 gap-3"><button type="button" class="min-h-11 rounded-full border border-outline-variant" @click="reset">بازنشانی</button><button class="min-h-11 rounded-full bg-primary font-bold text-white">اعمال</button></div>
    </form>
  </HomeDialog>
</template>
