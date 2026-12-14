<script setup lang="ts">
const text = ref('')

const tags = [
  { label: 'برخورد خوب', icon: 'check' },
  { label: 'کیفیت بالا', icon: 'star' },
  { label: 'قیمت مناسب', icon: 'star' },
  { label: 'تمیزی محیط', icon: 'check' },
  { label: 'سرویس‌دهی سریع', icon: 'compass' },
  { label: 'جای پارک', icon: 'location' }
]

const selectedTags = ref<string[]>([])

function toggleTag(label: string) {
  if (selectedTags.value.includes(label)) {
    selectedTags.value = selectedTags.value.filter(tag => tag !== label)
  } else {
    selectedTags.value.push(label)
  }
}
</script>

<template>
  <div class="" key="step2">
    <div class="bg-white dark:bg-[#1a1d2d] p-6 sm:p-8 flex flex-col gap-8">
      <div class="flex flex-col gap-2">
        <h1 class="text-2xl sm:text-3xl font-bold text-[#0e111b] dark:text-white leading-tight">
          تجربه خود را بنویسید
        </h1>
        <p class="text-[#505d95] dark:text-gray-400 text-base font-normal">
          لطفا تجربه خود را با جزئیات شرح دهید. نظرات دقیق به دیگران کمک بیشتری می‌کند.
        </p>
      </div>

      <div class="flex flex-col gap-3">
        <label class="text-[#0e111b] dark:text-gray-200 text-base font-medium flex items-center gap-2" for="review-text">
          <AppIcon name="star" :size="20" class="text-primary" />
          متن نظر
        </label>
        <div class="relative group">
          <textarea
            id="review-text"
            v-model="text"
            class="w-full min-h-[200px] resize-y rounded-lg border border-[#d1d5e6] dark:border-gray-600 bg-background-light dark:bg-[#111421] text-[#0e111b] dark:text-white p-4 text-base focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all placeholder:text-[#505d95] dark:placeholder:text-gray-500"
            placeholder="نظر خود را بنویسید... نکات مثبت و منفی، کیفیت سرویس و رفتار پرسنل را شرح دهید."
          />
          <div
            class="absolute bottom-3 left-3 text-xs px-2 rounded"
            :class="text.length >= 20 ? 'text-emerald-600 bg-emerald-50' : 'text-[#505d95] dark:text-gray-500 bg-background-light dark:bg-[#111421]'"
          >
            {{ text.length }} / حداقل ۲۰ کاراکتر
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold text-[#0e111b] dark:text-white flex items-center gap-2">
            <AppIcon name="bookmark" :size="20" class="text-primary" />
            انتخاب برچسب‌ها
          </h3>
          <span class="text-xs text-[#505d95] dark:text-gray-400 bg-[#f0f2f5] dark:bg-gray-800 px-2 py-1 rounded">اختیاری</span>
        </div>
        <p class="text-sm text-[#505d95] dark:text-gray-400">نقاط قوت و ضعف این کسب و کار را انتخاب کنید:</p>
        <div class="flex flex-wrap gap-3">
          <button
            v-for="tag in tags"
            :key="tag.label"
            type="button"
            class="group flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200"
            :class="selectedTags.includes(tag.label)
              ? 'bg-primary/10 border-primary text-primary'
              : 'bg-white dark:bg-[#252836] border-[#d1d5e6] dark:border-gray-600 text-[#505d95] dark:text-gray-300 hover:border-primary hover:text-primary'"
            @click="toggleTag(tag.label)"
          >
            <AppIcon :name="tag.icon" :size="18" />
            <span class="text-sm font-medium">{{ tag.label }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
