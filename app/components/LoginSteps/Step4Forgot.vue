<script setup lang="ts">
defineProps<{ phone: string }>()
const emit = defineEmits<{
  submit: [payload: { password: string }]
  back: []
}>()

const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')

function submit() {
  errorMessage.value = ''

  if (password.value.length < 6) {
    errorMessage.value = 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'رمز عبور و تکرار آن یکسان نیستند.'
    return
  }

  emit('submit', { password: password.value })
}
</script>

<template>
  <div key="forgot" class="p-8 flex flex-col gap-5">
    <div class="text-center space-y-2">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white">بازیابی رمز عبور</h2>
      <p class="text-gray-600 dark:text-gray-400 text-sm">
        برای شماره {{ phone }} یک رمز عبور جدید تعیین کنید.
      </p>
    </div>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">رمز عبور جدید</span>
      <input
        v-model="password"
        class="w-full h-12 bg-[#f8f8fb] dark:bg-[#111121] border border-[#d1d1d1] dark:border-[#3f3f5a] rounded-lg px-4 text-sm text-left text-[#0e0e1b] dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        dir="ltr"
        placeholder="••••••"
        type="password"
      >
    </label>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">تکرار رمز عبور جدید</span>
      <input
        v-model="confirmPassword"
        class="w-full h-12 bg-[#f8f8fb] dark:bg-[#111121] border border-[#d1d1d1] dark:border-[#3f3f5a] rounded-lg px-4 text-sm text-left text-[#0e0e1b] dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        dir="ltr"
        placeholder="••••••"
        type="password"
      >
    </label>

    <p v-if="errorMessage" class="text-red-600 text-sm text-center">{{ errorMessage }}</p>

    <button
      type="button"
      class="w-full h-12 bg-primary hover:bg-[#15159a] text-white text-base font-bold rounded-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98]"
      @click="submit"
    >
      ذخیره رمز عبور
    </button>

    <button type="button" class="text-xs text-gray-500 hover:text-primary transition-colors" @click="emit('back')">
      بازگشت
    </button>
  </div>
</template>
