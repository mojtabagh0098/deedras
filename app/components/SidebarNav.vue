<script setup lang="ts">
defineProps<{
  user?: { name: string; handle: string; avatar: string }
}>()

const emit = defineEmits<{ openReview: [] }>()
const route = useRoute()

const items = [
  { to: '/', label: 'خانه', icon: 'home' },
  { to: '/explore', label: 'کاوش', icon: 'compass' },
  { to: '/notifications', label: 'اعلان‌ها', icon: 'bell', badge: true },
  { to: '/saved', label: 'ذخیره‌ها', icon: 'bookmark' }
]

function isActive(to: string) {
  return route.path === to
}
</script>

<template>
  <nav class="col-span-1 lg:col-span-2 hidden md:flex flex-col h-screen sticky top-0 py-6 items-center border-l bg-surface-container-lowest shadow-sm flex-shrink-0 z-40">
    <RouterLink class="mb-stack-lg group flex flex-col items-center gap-2" to="/">
      <img src="/img/logo.png" alt="دیدرس" class="size-12 object-contain">
    </RouterLink>

    <ul class="flex flex-col gap-4 w-full p-4">
      <li v-for="item in items" :key="item.to">
        <RouterLink
          :to="item.to"
          class="flex flex-col items-center gap-1 p-3 rounded-lg transition-all duration-200"
          :class="isActive(item.to)
            ? 'text-primary font-bold scale-95 bg-surface-container-low'
            : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'"
        >
          <span class="relative">
            <AppIcon :name="item.icon" :size="24" />
            <span v-if="item.badge" class="absolute -top-0.5 -left-0.5 w-2 h-2 rounded-full bg-error" />
          </span>
          <span class="font-label-sm text-label-sm text-center">{{ item.label }}</span>
        </RouterLink>
      </li>
    </ul>

    <div class="w-full px-4 mb-stack-lg">
      <button
        type="button"
        class="w-full flex md:flex-col lg:flex-row items-center justify-center gap-1 lg:gap-2 bg-primary text-on-primary py-3 rounded-2xl lg:rounded-full hover:bg-primary-container transition-colors shadow-sm"
        @click="emit('openReview')"
      >
        <AppIcon name="plus" :size="20" />
        <span class="text-label-md font-label-md">ثبت تجربه</span>
      </button>
    </div>

    <div class="mt-auto pt-6 border-t border-outline-variant w-full">
      <RouterLink
        to="/settings"
        class="flex items-center gap-3 px-4 py-2 mb-2 text-on-surface-variant hover:text-primary transition-colors"
        :class="{ 'text-primary': route.path === '/settings' }"
      >
        <AppIcon name="settings" :size="20" />
        <span class="hidden lg:block font-label-md text-label-md">تنظیمات</span>
      </RouterLink>
      <RouterLink to="/profile" class="flex items-center gap-3 px-4">
        <img
          :src="user?.avatar || '/img/user.png'"
          alt="آواتار کاربر"
          class="w-10 h-10 rounded-full object-cover border-2 border-primary"
        >
        <div class="hidden lg:block overflow-hidden">
          <p class="text-xs font-bold truncate">{{ user?.name || 'کاربر دیدرس' }}</p>
          <p class="text-[10px] text-on-surface-variant truncate">{{ user?.handle || '@deedras' }}</p>
        </div>
      </RouterLink>
    </div>
  </nav>
</template>
