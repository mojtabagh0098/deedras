<script setup lang="ts">
const props = withDefaults(defineProps<{
  postId: string
  likes?: number
  comments?: number
}>(), {
  likes: 24,
  comments: 5
})

const { showToast } = useToast()

const liked = ref(false)
const saved = ref(false)

const likeCount = computed(() => props.likes + (liked.value ? 1 : 0))

function toggleLike() {
  liked.value = !liked.value
  showToast(liked.value ? 'تجربه پسندیده شد' : 'پسند برداشته شد')
}

function toggleSave() {
  saved.value = !saved.value
  showToast(saved.value ? 'تجربه ذخیره شد' : 'از ذخیره‌ها حذف شد')
}

function openComments() {
  navigateTo(`/p/${props.postId}`)
}

async function share() {
  const url = `${window.location.origin}/p/${props.postId}`

  try {
    if (navigator.share) {
      await navigator.share({ title: 'تجربه در دیدرس', url })
      return
    }
    await navigator.clipboard.writeText(url)
    showToast('لینک تجربه کپی شد')
  } catch {
    showToast('اشتراک‌گذاری انجام نشد', 'error')
  }
}
</script>

<template>
  <div class="flex items-center justify-between border-t border-outline-variant pt-3 mt-1">
    <div class="flex items-center gap-4">
      <button
        type="button"
        class="flex items-center gap-1 text-label-sm transition-colors"
        :class="liked ? 'text-primary font-bold' : 'text-on-surface-variant'"
        @click="toggleLike"
      >
        <AppIcon name="star" :size="20" />
        <span class="font-numbers">{{ likeCount }}</span>
      </button>
      <button
        type="button"
        class="flex items-center gap-1 text-on-surface-variant text-label-sm hover:text-primary transition-colors"
        @click="openComments"
      >
        <AppIcon name="bell" :size="20" />
        <span class="font-numbers">{{ comments }}</span>
      </button>
    </div>
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="transition-colors"
        :class="saved ? 'text-primary' : 'text-on-surface-variant hover:text-primary'"
        :aria-label="saved ? 'حذف از ذخیره‌ها' : 'ذخیره تجربه'"
        @click="toggleSave"
      >
        <AppIcon name="bookmark" :size="20" />
      </button>
      <button
        type="button"
        class="text-on-surface-variant hover:text-primary transition-colors"
        aria-label="اشتراک‌گذاری تجربه"
        @click="share"
      >
        <AppIcon name="chevron-left" :size="20" />
      </button>
    </div>
  </div>
</template>
