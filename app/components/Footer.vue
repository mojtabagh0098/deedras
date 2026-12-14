<script setup lang="ts">
defineEmits<{ openReview: [] }>()

const socials = [
  { name: 'اینستاگرام', url: 'https://instagram.com', icon: 'instagram' },
  { name: 'توییتر', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'تلگرام', url: 'https://telegram.org', icon: 'telegram' }
]
</script>

<template>
  <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,35,111,0.06)] md:hidden">
    <RouterLink class="flex flex-col items-center justify-center text-blue-700 dark:text-blue-300 scale-110 transition-transform text-[10px] font-semibold uppercase tracking-widest flex-1" to="/">
      <span class="material-symbols-outlined mb-1 fill-blue-700 dark:fill-blue-300" style="font-variation-settings: 'FILL' 1;">
        <AppIcon name="home" :size="24" />
      </span>
      <span class="font-label">تجربه‌ها</span>
    </RouterLink>
    <RouterLink class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-200 text-[10px] font-semibold uppercase tracking-widest flex-1 transition-all duration-150 ease-in-out" to="/explore">
      <span class="material-symbols-outlined mb-1 fill-slate-500">
        <AppIcon name="compass" :size="24" />
      </span>
      <span class="font-label">دسته‌بندی‌ها</span>
    </RouterLink>
    <div class="flex-1 flex justify-center -mt-10 relative z-10">
      <button type="button" @click="$emit('openReview')" class="w-14 h-14 bg-gradient-to-tr from-primary to-primary-container rounded-full flex items-center justify-center shadow-lg shadow-primary/20 text-on-primary hover:opacity-90 transition-opacity">
        <span class="material-symbols-outlined text-3xl fill-white">
          <AppIcon name="plus" :size="28" />
        </span>
      </button>
    </div>
    <RouterLink class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-200 text-[10px] font-semibold uppercase tracking-widest flex-1 transition-all duration-150 ease-in-out" to="/saved">
      <span class="material-symbols-outlined mb-1 fill-slate-500">
        <AppIcon name="bookmark" :size="24" />
      </span>
      <span class="font-label">ذخیره‌شده‌ها</span>
    </RouterLink>
    <RouterLink class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-200 text-[10px] font-semibold uppercase tracking-widest flex-1 transition-all duration-150 ease-in-out" to="/profile">
      <span class="material-symbols-outlined mb-1 fill-slate-500">
        <AppIcon name="user" :size="24" />
      </span>
      <span class="font-label">پروفایل</span>
    </RouterLink>
  </nav>

  <footer id="footer" class="bg-white border-t border-[#e3e6ef] px-8 py-8 mt-10">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <RouterLink to="/" class="flex items-center gap-3 mb-2 md:mb-0">
        <span class="text-[#0057a3] text-2xl font-extrabold tracking-tight select-none" style="letter-spacing:-1px;">دیدرس</span>
        <span class="font-semibold text-gray-500 text-[15px]">بررسی و کشف کسب‌وکارهای برتر ایران</span>
      </RouterLink>
      <div class="flex items-center gap-5">
        <RouterLink class="text-gray-600 text-[15px] hover:text-[#0057a3] transition" to="/about">درباره ما</RouterLink>
        <RouterLink class="text-gray-600 text-[15px] hover:text-[#0057a3] transition" to="/contact">تماس با ما</RouterLink>
        <RouterLink class="text-gray-600 text-[15px] hover:text-[#0057a3] transition" to="/terms">قوانین</RouterLink>
      </div>
      <div class="flex items-center gap-4">
        <a v-for="social in socials" :key="social.name" :href="social.url" target="_blank" rel="noopener"
          :aria-label="social.name"
          class="text-[#0057a3] text-xl hover:text-[#083e6b] transition">
          <AppIcon :name="social.icon === 'instagram' ? 'user' : social.icon === 'twitter' ? 'compass' : 'bell'" :size="20" />
        </a>
      </div>
    </div>
    <div class="text-center text-gray-400 text-xs mt-6">© 2024 دیدرس. تمامی حقوق محفوظ است.</div>
  </footer>
</template>
