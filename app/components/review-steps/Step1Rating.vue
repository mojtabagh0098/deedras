<script setup lang="ts">
const rating = ref(0)

const labels = ['', 'خیلی بد', 'بد', 'متوسط', 'خوب', 'عالی']
const ratingLabel = computed(() => labels[rating.value] || 'برای امتیازدهی روی ستاره‌ها بزنید')
</script>

<template>
  <div class="p-8" key="step1">
    <div class="flex items-center gap-4 p-4 mb-10 rounded-xl bg-[#f8f9fb] dark:bg-white/5 border border-transparent hover:border-primary/20 transition-all">
      <img
        alt="لوگوی کافه لمیز"
        class="h-16 w-16 shrink-0 rounded-lg object-cover shadow-sm"
        src="/img/biz/coffe.webp"
      >
      <div class="flex-1 min-w-0">
        <h3 class="text-lg font-bold text-text-main dark:text-white truncate">کافه لمیز</h3>
        <div class="flex items-center gap-1 text-sm text-text-sub mt-1">
          <AppIcon name="location" :size="16" />
          <span class="text-truncate font-medium">تهران، خیابان ولیعصر، بالاتر از پارک ساعی</span>
        </div>
      </div>
    </div>

    <div class="flex flex-col items-center justify-center gap-6 py-4">
      <h2 class="text-xl font-bold text-text-main dark:text-white text-center">
        چقدر از تجربه خود راضی بودید؟
      </h2>

      <StarRating v-model="rating" :size="48" />

      <div class="h-8 flex items-center justify-center">
        <span class="font-bold text-lg" :class="rating ? 'text-accent' : 'text-text-sub'">{{ ratingLabel }}</span>
      </div>
    </div>

    <div class="mt-8">
      <h3 class="text-sm font-bold text-text-main dark:text-white mb-3">امتیاز جزئی (اختیاری)</h3>
      <ReviewStepsDetailedRating />
    </div>
  </div>
</template>
