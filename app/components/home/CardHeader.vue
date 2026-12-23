<script setup lang="ts">
import type { User } from '~/data/home'
const props = defineProps<{ user: User; hoursAgo: number }>()
const emit = defineEmits<{ report: [] }>()
const { relations, toggle } = useHomeFeed()
const { showToast } = useToast()
const open = ref(false)
const ago = computed(() => props.hoursAgo < 24 ? `${fa(props.hoursAgo)} ساعت پیش` : `${fa(Math.floor(props.hoursAgo / 24))} روز پیش`)
const following = computed(() => relations.value.following.includes(props.user.id))
const notify = computed(() => relations.value.notify.includes(props.user.id))
function act(kind: 'following' | 'notify' | 'blocked') {
  open.value = false
  if (kind === 'blocked' && !window.confirm(`@${props.user.id} مسدود شود؟`)) return
  const on = toggle(relations.value[kind], props.user.id)
  showToast({ following: on ? 'دنبال شد' : 'دیگر دنبال نمی‌کنید', notify: on ? 'اعلان‌ها روشن شد' : 'اعلان‌ها خاموش شد', blocked: 'کاربر مسدود شد' }[kind])
}
const out = (e: FocusEvent) => { if (!(e.currentTarget as Node).contains(e.relatedTarget as Node)) open.value = false }
const item = 'flex min-h-11 w-full items-center gap-2 px-4 text-sm hover:bg-surface-container-low'
</script>
<template>
  <header class="flex items-center gap-3">
    <img :src="user.avatar" alt="" class="size-11 rounded-full object-cover">
    <div class="min-w-0 flex-1">
      <p class="flex items-center gap-1 text-sm"><b class="truncate">{{ user.name }}</b><AppIcon v-if="user.verified" name="verified" :size="16" class="shrink-0 text-blue-600" role="img" aria-label="تأییدشده" /><bdi dir="ltr" class="truncate text-xs text-outline">@{{ user.id }}</bdi></p>
      <p class="truncate text-xs text-on-surface-variant">{{ user.bio }} · {{ ago }}</p>
    </div>
    <div class="relative" @focusout="out" @keydown.esc="open = false">
      <button type="button" aria-label="بیشتر" :aria-expanded="open" class="grid size-11 place-items-center rounded-full hover:bg-surface-container-low" @click="open = !open"><AppIcon name="more" /></button>
      <div v-if="open" class="absolute left-0 top-full z-20 w-60 overflow-hidden rounded-xl border border-outline-variant/60 bg-white py-1 shadow-card">
        <button type="button" :class="item" @click="act('following')"><AppIcon :name="following ? 'check' : 'plus'" :size="18" />{{ following ? 'دنبال می‌کنید' : 'دنبال کردن' }}</button>
        <button type="button" :class="item" @click="act('notify')"><AppIcon name="bell" :size="18" />{{ notify ? 'خاموش کردن اعلان‌ها' : 'روشن کردن اعلان‌ها' }}</button>
        <button type="button" :class="item" @click="act('blocked')"><AppIcon name="close" :size="18" />مسدود کردن <bdi dir="ltr">@{{ user.id }}</bdi></button>
        <button type="button" :class="[item, 'text-error']" @click="open = false; emit('report')"><AppIcon name="flag" :size="18" />گزارش دادن</button>
      </div>
    </div>
  </header>
</template>
