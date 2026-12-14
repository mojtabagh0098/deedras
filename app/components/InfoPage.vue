<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <main class="col-span-1 lg:col-span-10 flex-1 flex justify-center py-10 px-4 lg:px-0">
    <div class="w-full max-w-[760px] flex flex-col gap-6">
      <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 class="text-2xl font-bold text-primary mb-2">{{ title }}</h1>
        <p v-if="subtitle" class="text-sm text-gray-500 dark:text-gray-400">{{ subtitle }}</p>
      </div>
      <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-5 text-sm leading-7 text-gray-700 dark:text-gray-300">
        <slot />
      </div>
      <RouterLink to="/" class="text-sm text-primary hover:underline">بازگشت به خانه</RouterLink>
    </div>
  </main>
</template>
