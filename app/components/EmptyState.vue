<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  description?: string
}>(), {
  description: ''
})
</script>

<template>
  <div class="flex-grow flex flex-col items-center justify-center bg-surface-container-lowest rounded-3xl border border-outline-variant/20 p-8 shadow-[0_8px_30px_rgba(0,0,0,0.02)] min-h-[400px]">
    <div class="relative w-48 h-48 mb-8 flex items-center justify-center">
      <div class="absolute inset-0 bg-primary-fixed/40 rounded-full blur-2xl" />
      <div class="relative w-32 h-32 bg-white/60 backdrop-blur-md rounded-full border border-white/50 shadow-lg flex items-center justify-center">
        <slot name="icon">
          <svg xmlns="http://www.w3.org/2000/svg" height="64px" viewBox="0 0 24 24" width="64px" class="fill-primary/80">
            <path d="M17 11v6.97l-5-2.14-5 2.14V5h6V3H7C5.9 3 5 3.9 5 5v16l7-3 7 3V11h-2Zm4-4h-2v2h-2V7h-2V5h2V3h2v2h2v2Z" />
          </svg>
        </slot>
      </div>
    </div>
    <h3 class="font-headline-md text-headline-md text-on-background mb-3 text-center font-medium">
      {{ title }}
    </h3>
    <p v-if="description" class="font-body-md text-body-md text-secondary text-center max-w-sm mb-8 leading-relaxed">
      {{ description }}
    </p>
    <div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
      <slot name="actions" />
    </div>
  </div>
</template>
