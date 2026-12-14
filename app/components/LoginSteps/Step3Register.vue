<script setup lang="ts">
defineProps<{ phone: string }>()
const emit = defineEmits<{
  submit: [payload: { name: string; email: string; password: string }]
  back: []
}>()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const isLoading = ref(false)

async function submit() {
  errorMessage.value = ''

  if (name.value.trim().length < 3) {
    errorMessage.value = 'نام و نام خانوادگی را کامل وارد کنید.'
    return
  }
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errorMessage.value = 'ایمیل وارد شده معتبر نیست.'
    return
  }
  if (password.value.length < 6) {
    errorMessage.value = 'رمز عبور باید حداقل ۶ کاراکتر باشد.'
    return
  }
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'رمز عبور و تکرار آن یکسان نیستند.'
    return
  }

  isLoading.value = true
  await new Promise(resolve => setTimeout(resolve, 600))
  isLoading.value = false

  emit('submit', { name: name.value.trim(), email: email.value.trim(), password: password.value })
}
</script>

<template>
  <div key="register" class="p-8 flex flex-col gap-5">
    <div class="text-center space-y-2">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white">تکمیل ثبت‌نام</h2>
      <p class="text-gray-600 dark:text-gray-400 text-sm">
        شماره {{ phone }} تایید شد. برای ساخت حساب، اطلاعات زیر را کامل کنید.
      </p>
    </div>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">نام و نام خانوادگی</span>
      <input
        v-model="name"
        class="w-full h-12 bg-[#f8f8fb] dark:bg-[#111121] border border-[#d1d1d1] dark:border-[#3f3f5a] rounded-lg px-4 text-sm text-[#0e0e1b] dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        placeholder="مثلاً سارا احمدی"
        type="text"
      >
    </label>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">ایمیل (اختیاری)</span>
      <input
        v-model="email"
        class="w-full h-12 bg-[#f8f8fb] dark:bg-[#111121] border border-[#d1d1d1] dark:border-[#3f3f5a] rounded-lg px-4 text-sm text-left text-[#0e0e1b] dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        dir="ltr"
        placeholder="you@example.com"
        type="email"
      >
    </label>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">رمز عبور</span>
      <input
        v-model="password"
        class="w-full h-12 bg-[#f8f8fb] dark:bg-[#111121] border border-[#d1d1d1] dark:border-[#3f3f5a] rounded-lg px-4 text-sm text-left text-[#0e0e1b] dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
        dir="ltr"
        placeholder="••••••"
        type="password"
      >
    </label>

    <label class="block space-y-2">
      <span class="text-sm font-bold text-gray-900 dark:text-gray-200">تکرار رمز عبور</span>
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
      :disabled="isLoading"
      class="w-full h-12 bg-primary hover:bg-[#15159a] text-white text-base font-bold rounded-lg shadow-lg shadow-primary/25 transition-all active:scale-[0.98] disabled:opacity-60"
      @click="submit"
    >
      {{ isLoading ? 'در حال ثبت...' : 'ساخت حساب' }}
    </button>

    <button type="button" class="text-xs text-gray-500 hover:text-primary transition-colors" @click="emit('back')">
      بازگشت به مرحله قبل
    </button>
  </div>
</template>
