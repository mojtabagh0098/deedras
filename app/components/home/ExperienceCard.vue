<script setup lang="ts">
import type { Experience } from '~/data/home'
const props = defineProps<{ experience: Experience }>()
const emit = defineEmits<{ different: []; share: []; report: [] }>()
const { place, user, mine, comments, toggle } = useHomeFeed()
const { showToast } = useToast()
const e = computed(() => props.experience)
const useful = computed(() => mine.value.useful.includes(e.value.id))
const marked = computed(() => mine.value.marked.includes(e.value.id))
const showComments = ref(false), text = ref('')
const mark = () => showToast(toggle(mine.value.marked, e.value.id) ? 'به نشانک‌ها اضافه شد' : 'از نشانک‌ها برداشته شد')
const send = () => { if (!text.value.trim()) return; (comments.value[e.value.id] ||= []).push(text.value.trim()); text.value = '' }
const second = 'flex min-h-11 items-center gap-1.5 rounded-full px-3 text-xs text-on-surface-variant hover:bg-surface-container-low'
</script>
<template>
  <article class="flex flex-col gap-3 bg-white p-4 md:rounded-2xl md:shadow-soft">
    <HomeCardHeader :user="user(e.userId)" :hours-ago="e.hoursAgo" @report="emit('report')" />
    <HomePlaceCard :place="place(e.placeId)" row />
    <p class="flex items-center gap-2 text-sm"><span class="text-on-surface-variant">امتیاز این تجربه:</span><span class="text-lg leading-none text-star" aria-hidden="true">{{ '★'.repeat(e.rating) }}<span class="text-outline-variant">{{ '★'.repeat(5 - e.rating) }}</span></span><b>{{ fa(e.rating) }} از ۵</b></p>
    <p class="text-[15px] leading-8">{{ e.text }}</p>
    <p v-if="e.topics.length" class="flex flex-wrap gap-2"><NuxtLink v-for="t in e.topics" :key="t" :to="{ path: '/explore', query: { topic: t } }" class="rounded-md bg-surface-container-low px-2 py-1 text-xs text-on-surface-variant hover:text-primary">{{ t }}</NuxtLink></p>
    <HomeGallery v-if="e.images.length" :images="e.images" :alt="`عکس ${place(e.placeId).name}`" />
    <div class="grid grid-cols-1 gap-2 min-[380px]:grid-cols-[auto_1fr]">
      <button type="button" :aria-pressed="useful" class="flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition-colors" :class="useful ? 'bg-primary text-white' : 'bg-blue-50 text-primary hover:bg-blue-100'" @click="toggle(mine.useful, e.id)"><AppIcon name="thumb" :size="18" />مفید بود {{ fa(e.useful + (useful ? 1 : 0)) }}</button>
      <button type="button" class="flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/30 px-4 text-sm font-bold text-primary hover:bg-blue-50" @click="emit('different')"><AppIcon name="route" :size="18" />من تجربه متفاوتی داشتم</button>
    </div>
    <div class="flex justify-between">
      <button type="button" :class="second" :aria-expanded="showComments" @click="showComments = !showComments"><AppIcon name="comment" :size="18" />نظر {{ comments[e.id]?.length ? fa(comments[e.id].length) : '' }}</button>
      <button type="button" :class="[second, marked && 'font-bold !text-primary']" :aria-pressed="marked" @click="mark"><AppIcon name="bookmark" :size="18" />نشانک</button>
      <button type="button" :class="second" @click="emit('share')"><AppIcon name="send" :size="18" class="-scale-x-100" />همرسانی</button>
    </div>
    <div v-if="e.reply" class="rounded-xl bg-surface-container-low p-3 text-sm"><p class="mb-1 text-xs font-bold text-primary">پاسخ صاحب کسب‌وکار · {{ place(e.placeId).name }}</p><p class="text-on-surface-variant leading-7">{{ e.reply }}</p></div>
    <div v-if="showComments" class="flex flex-col gap-2">
      <p v-for="(c, i) in comments[e.id]" :key="i" class="rounded-xl bg-surface-container-low p-2 text-sm"><b>شما: </b>{{ c }}</p>
      <form class="flex gap-2" @submit.prevent="send"><input v-model="text" aria-label="نظر شما" placeholder="نظرتان را بنویسید" class="min-h-11 min-w-0 flex-1 rounded-full border border-outline-variant px-4 text-sm focus:border-primary"><button class="rounded-full bg-primary px-4 text-sm font-bold text-white">ارسال</button></form>
    </div>
  </article>
</template>
