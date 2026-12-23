<script setup lang="ts">
const props = defineProps<{ modelValue: boolean; title: string }>()
const emit = defineEmits<{ 'update:modelValue': [boolean] }>()
const el = ref<HTMLDialogElement>()
watch(() => props.modelValue, v => v ? el.value?.showModal() : el.value?.close())
</script>
<template>
  <dialog ref="el" :aria-label="title" class="m-0 mt-auto w-full max-w-none max-h-[85vh] rounded-t-2xl bg-white p-5 text-on-surface backdrop:bg-black/50 sm:m-auto sm:max-w-md sm:rounded-2xl" @close="emit('update:modelValue', false)" @click.self="el?.close()">
    <header class="flex items-center justify-between mb-3"><h2 class="font-bold text-lg">{{ title }}</h2>
      <button type="button" aria-label="بستن" class="size-11 grid place-items-center rounded-full hover:bg-surface-container-low" @click="el?.close()"><AppIcon name="close" :size="20" /></button></header>
    <slot />
  </dialog>
</template>
