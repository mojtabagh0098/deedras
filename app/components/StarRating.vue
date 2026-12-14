<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue: number
  max?: number
  size?: number
  readonly?: boolean
}>(), {
  max: 5,
  size: 24,
  readonly: false
})

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const hovered = ref(0)
const active = computed(() => hovered.value || props.modelValue)

function select(value: number) {
  if (props.readonly) return
  emit('update:modelValue', value)
}
</script>

<template>
  <div
    class="flex flex-row-reverse items-center gap-1"
    dir="ltr"
    @mouseleave="hovered = 0"
  >
    <button
      v-for="star in max"
      :key="star"
      type="button"
      :disabled="readonly"
      :aria-label="`${star} ستاره`"
      class="p-0.5 transition-transform"
      :class="readonly ? 'cursor-default' : 'hover:scale-110 active:scale-95'"
      @mouseenter="hovered = star"
      @click="select(star)"
    >
      <svg
        :width="size"
        :height="size"
        viewBox="0 0 24 24"
        :class="active >= star ? 'fill-accent' : 'fill-outline-variant'"
      >
        <path d="m12 17.27 4.15 2.51-1.1-4.72 3.66-3.17-4.82-.41L12 7l-1.89 4.48-4.82.41 3.66 3.17-1.1 4.72L12 17.27Z" />
      </svg>
    </button>
  </div>
</template>
