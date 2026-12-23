<script setup lang="ts">
import { areas, type Experience } from '~/data/home'
const { tab, area, filters, feed, user, place } = useHomeFeed()
const { showToast } = useToast()
const tabs = [['foryou', 'برای شما'], ['following', 'دنبال‌شده‌ها'], ['near', 'اطراف من']]
const query = ref(''), compose = ref(false), filterOpen = ref(false), shareOpen = ref(false), reportOpen = ref(false)
const current = ref<Experience>(), reason = ref('')
const active = computed(() => JSON.stringify(filters.value) !== JSON.stringify(defaultFilters()))
const shareUrl = computed(() => import.meta.client && current.value ? `${location.origin}/p/${current.value.placeId}` : '')
const search = () => navigateTo({ path: '/explore', query: query.value ? { q: query.value } : {} })
const share = (e: Experience) => { current.value = e; shareOpen.value = true }
const report = (e: Experience) => { current.value = e; reason.value = ''; reportOpen.value = true }
const sendReport = () => { reportOpen.value = false; showToast('گزارش شما ثبت شد و بررسی می‌شود') }
</script>
<template>
  <div class="flex min-w-0 flex-1 items-start gap-6 pb-24 md:pb-6">
    <div class="mx-auto flex w-full min-w-0 max-w-2xl flex-1 flex-col gap-3">
      <header class="flex items-center justify-between bg-white px-4 py-3 md:bg-transparent md:px-0 md:pt-6">
        <div class="flex items-center gap-2"><img src="/img/logo.png" alt="" class="size-9 object-contain md:hidden"><div><h1 class="text-xl font-black text-primary md:text-3xl">دیدرس</h1><p class="hidden text-sm text-on-surface-variant md:block">تجربه‌های واقعی مردم از مکان‌های شهر</p></div></div>
        <div class="flex items-center gap-1">
          <label class="flex items-center gap-1 text-primary"><AppIcon name="location" :size="18" /><select v-model="area" aria-label="محله" class="min-h-11 rounded-full bg-blue-50 px-2 text-sm font-bold"><option v-for="a in areas" :key="a">{{ a }}</option></select></label>
          <NuxtLink to="/notifications" aria-label="اعلان‌ها" class="grid size-11 place-items-center md:hidden"><AppIcon name="bell" /></NuxtLink>
        </div>
      </header>
      <div class="sticky top-0 z-30 bg-white/95 px-4 pt-2 backdrop-blur md:rounded-2xl">
        <SearchBar v-model="query" :button="false" class="!h-12" @submit="search" />
        <div class="mt-1 flex items-center" role="tablist" aria-label="نوع فید">
          <button v-for="[id, label] in tabs" :key="id" type="button" role="tab" :aria-selected="tab === id" class="min-h-12 flex-1 border-b-2 text-sm transition-colors" :class="tab === id ? 'border-primary font-bold text-primary' : 'border-transparent text-on-surface-variant'" @click="tab = id">{{ label }}</button>
          <button type="button" aria-label="فیلتر و مرتب‌سازی" class="relative grid size-11 place-items-center text-primary" @click="filterOpen = true"><AppIcon name="filter" /><span v-if="active" class="absolute right-1 top-1 size-2 rounded-full bg-error" /></button>
        </div>
      </div>
      <button type="button" class="flex min-h-14 items-center gap-3 bg-white px-4 text-sm text-on-surface-variant md:rounded-2xl" @click="compose = true"><img src="/img/user.png" alt="" class="size-9 rounded-full">آخرین بار کجا رفتی؟ تجربه‌ات را بنویس</button>
      <template v-for="(e, i) in feed" :key="e.id">
        <HomeExperienceCard :experience="e" @different="compose = true" @share="share(e)" @report="report(e)" />
        <HomeNearby v-if="i === 0" />
        <HomeDiscovery v-if="i === 1" only="places" compact class="lg:hidden" />
        <HomeDiscovery v-if="i === 2" only="people" compact class="lg:hidden" />
      </template>
      <template v-if="!feed.length">
        <p class="bg-white p-8 text-center text-sm text-on-surface-variant md:rounded-2xl">تجربه‌ای با این تب و فیلترها پیدا نشد.<button type="button" class="mt-2 block w-full min-h-11 font-bold text-primary" @click="filters = defaultFilters(); tab = 'foryou'">بازنشانی</button></p>
        <HomeNearby />
      </template>
      <!-- وقتی فید کوتاه است، پیشنهادها در موبایل و تبلت حذف نشوند -->
      <HomeDiscovery v-if="feed.length < 2" only="places" compact class="lg:hidden" />
      <HomeDiscovery v-if="feed.length < 3" only="people" compact class="lg:hidden" />
      <HomeTopics class="lg:hidden" />
    </div>
    <aside class="sticky top-0 hidden max-h-screen w-80 shrink-0 flex-col gap-4 overflow-y-auto py-6 lg:flex">
      <HomeDiscovery only="places" /><HomeDiscovery only="people" /><HomeTopics class="shrink-0" /><FooterLinks />
    </aside>
    <HomeFilters v-model="filterOpen" />
    <HomeDialog v-model="reportOpen" title="گزارش تجربه">
      <form class="flex flex-col gap-2" @submit.prevent="sendReport">
        <p class="text-sm text-on-surface-variant">مشکل تجربهٔ {{ current && user(current.userId).name }} چیست؟</p>
        <label v-for="r in ['اطلاعات نادرست', 'توهین یا آزار', 'تبلیغ یا هرزنامه', 'نقض حریم خصوصی', 'دلیل دیگر']" :key="r" class="flex min-h-11 items-center gap-2 text-sm"><input v-model="reason" type="radio" name="reason" :value="r" required class="accent-primary">{{ r }}</label>
        <textarea aria-label="توضیحات" placeholder="توضیحات (اختیاری)" rows="3" class="rounded-xl border border-outline-variant p-3 text-sm" />
        <button class="min-h-11 rounded-full bg-primary font-bold text-white">ارسال گزارش</button>
      </form>
    </HomeDialog>
    <SingleBizShare v-if="current" v-model="shareOpen" :url="shareUrl" :experience-title="place(current.placeId).name" />
    <ReviewModal v-model="compose" />
  </div>
</template>
