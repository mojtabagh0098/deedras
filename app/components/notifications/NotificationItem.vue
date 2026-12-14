<script setup lang="ts">
withDefaults(defineProps<{
  unread?: boolean
  avatars?: string[]
  actionLabel?: string
}>(), {
  unread: false,
  avatars: () => [],
  actionLabel: ''
})

const emit = defineEmits<{
  open: []
  action: []
}>()
</script>

<template>
  <article
    class="p-4 transition-colors cursor-pointer flex gap-4 relative"
    :class="unread ? 'bg-blue-50/50 hover:bg-blue-50' : 'hover:bg-gray-50'"
    @click="emit('open')"
  >
    <span v-if="unread" class="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
    <div class="w-10 flex-shrink-0 flex items-center justify-center">
      <slot name="icon">
        <div class="flex">
          <img
            v-for="(avatar, index) in avatars"
            :key="avatar"
            alt="کاربر"
            class="w-8 h-8 rounded-full border-2 border-white object-cover"
            :class="{ '-mr-3': index > 0 }"
            :src="avatar"
          >
        </div>
      </slot>
    </div>
    <div class="flex-1 min-w-0">
      <slot />
      <button
        v-if="actionLabel"
        type="button"
        class="mt-2 text-xs font-medium text-primary border border-border-light px-3 py-1 rounded-full hover:bg-blue-50 transition-colors"
        @click.stop="emit('action')"
      >{{ actionLabel }}</button>
    </div>
  </article>
</template>
