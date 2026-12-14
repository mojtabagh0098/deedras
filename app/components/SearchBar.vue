<script setup lang="ts">
const props = withDefaults(defineProps<{
  modelValue?: string
  placeholder?: string
  button?: boolean
}>(), {
  modelValue: '',
  placeholder: 'جستجو برای مکان، تجربه، یا افراد...',
  button: true
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  submit: [value: string]
}>()

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div
    class="bg-surface-container-lowest border border-outline-variant rounded-full h-14 flex items-center shadow-sm focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all"
  >
    <input
      :value="modelValue"
      class="flex-1 bg-transparent border-none focus:ring-0 text-body-md font-body-md px-4 h-full placeholder:text-outline"
      :placeholder="placeholder"
      type="text"
      @input="onInput"
      @keyup.enter="emit('submit', modelValue)"
    >
    <button
      v-if="button"
      type="button"
      aria-label="جستجو"
      class="bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center shrink-0 hover:bg-primary-container transition-colors m-2"
      @click="emit('submit', modelValue)"
    >
      <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="#fff">
        <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
      </svg>
    </button>
  </div>
</template>
