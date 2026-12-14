<script setup lang="ts">
const emit = defineEmits<{ openReview: [] }>()
const route = useRoute()

const items = [
  { to: '/', label: 'خانه', icon: 'home' },
  { to: '/explore', label: 'کاوش', icon: 'compass' }
]

const rightItems = [
  { to: '/saved', label: 'ذخیره‌ها', icon: 'bookmark' },
  { to: '/profile', label: 'پروفایل', icon: 'user' }
]

function isActive(to: string) {
  return route.path === to
}
</script>

<template>
  <nav class="fixed bottom-0 left-0 w-full bg-surface-container-lowest border-t border-outline-variant z-50 h-[72px] pb-[env(safe-area-inset-bottom)] px-2 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
    <RouterLink
      v-for="item in items"
      :key="item.to"
      :to="item.to"
      class="flex-1 flex flex-col items-center justify-center gap-1 transition-colors"
      :class="isActive(item.to) ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'"
    >
      <AppIcon :name="item.icon" :size="24" />
      <span class="text-[11px]" :class="isActive(item.to) ? 'font-bold' : 'font-medium'">{{ item.label }}</span>
    </RouterLink>

    <div class="flex-1 flex justify-center -mt-8 relative z-10">
      <button
        type="button"
        aria-label="ثبت تجربه جدید"
        class="w-16 h-16 bg-primary text-on-primary rounded-[20px] shadow-lg flex items-center justify-center rotate-45 transition-transform hover:bg-primary-container"
        @click="emit('openReview')"
      >
        <span class="-rotate-45"><AppIcon name="plus" :size="30" /></span>
      </button>
    </div>

    <RouterLink
      v-for="item in rightItems"
      :key="item.to"
      :to="item.to"
      class="flex-1 flex flex-col items-center justify-center gap-1 transition-colors"
      :class="isActive(item.to) ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'"
    >
      <AppIcon :name="item.icon" :size="24" />
      <span class="text-[11px]" :class="isActive(item.to) ? 'font-bold' : 'font-medium'">{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>
