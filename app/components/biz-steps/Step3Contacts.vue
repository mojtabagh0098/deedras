<script setup lang="ts">
const emit = defineEmits<{
  'update:step': [step: number]
  submit: []
}>()

const { showToast } = useToast()

const form = reactive({
  phone: '',
  website: '',
  instagram: '',
  telegram: '',
  whatsapp: ''
})

const errorMessage = ref('')

function back() {
  emit('update:step', 2)
}

function submit() {
  errorMessage.value = ''

  if (!form.phone.trim() && !form.website.trim() && !form.instagram.trim()) {
    errorMessage.value = 'حداقل یکی از راه‌های ارتباطی را وارد کنید.'
    return
  }

  if (form.phone && !/^0\d{2,3}-?\d{7,8}$/.test(form.phone.replace(/\s/g, ''))) {
    errorMessage.value = 'شماره تماس معتبر نیست. نمونه: 021-12345678'
    return
  }

  showToast('اطلاعات تماس ذخیره شد')
  emit('submit')
}
</script>

<template>
  <div class="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
    <div class="pt-8 pb-4 border-b border-gray-50 dark:border-gray-800">
      <h2 class="text-2xl font-bold text-center">اطلاعات تماس</h2>
      <p class="text-center text-gray-500 dark:text-gray-400 mt-2">
        راه‌های ارتباطی کسب‌وکار خود را وارد کنید تا مشتریان بتوانند با شما در تماس باشند.
      </p>
    </div>

    <div class="p-8 flex flex-col gap-6">
      <label class="flex flex-col gap-2">
        <span class="text-[#111217] dark:text-gray-200 text-base font-semibold">شماره تماس</span>
        <input
          v-model="form.phone"
          class="form-input w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111217] dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 h-14 px-4 text-base transition-all placeholder:text-gray-400 text-left"
          dir="ltr"
          placeholder="021-12345678"
          type="tel"
        >
      </label>

      <label class="flex flex-col gap-2">
        <span class="text-[#111217] dark:text-gray-200 text-base font-semibold">وب‌سایت (اختیاری)</span>
        <input
          v-model="form.website"
          class="form-input w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111217] dark:text-white focus:border-primary focus:ring-2 focus:ring-primary/20 h-14 px-4 text-base transition-all placeholder:text-gray-400 text-left"
          dir="ltr"
          placeholder="www.example.com"
          type="url"
        >
      </label>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label class="flex flex-col gap-2">
          <span class="text-sm font-semibold text-[#111217] dark:text-gray-200">اینستاگرام</span>
          <input
            v-model="form.instagram"
            class="form-input w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 text-sm text-left focus:border-primary focus:ring-2 focus:ring-primary/20"
            dir="ltr"
            placeholder="@username"
            type="text"
          >
        </label>
        <label class="flex flex-col gap-2">
          <span class="text-sm font-semibold text-[#111217] dark:text-gray-200">تلگرام</span>
          <input
            v-model="form.telegram"
            class="form-input w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 text-sm text-left focus:border-primary focus:ring-2 focus:ring-primary/20"
            dir="ltr"
            placeholder="t.me/username"
            type="text"
          >
        </label>
        <label class="flex flex-col gap-2">
          <span class="text-sm font-semibold text-[#111217] dark:text-gray-200">واتساپ</span>
          <input
            v-model="form.whatsapp"
            class="form-input w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 h-12 px-4 text-sm text-left focus:border-primary focus:ring-2 focus:ring-primary/20"
            dir="ltr"
            placeholder="09xxxxxxxxx"
            type="tel"
          >
        </label>
      </div>

      <p v-if="errorMessage" class="text-red-600 text-sm text-center">{{ errorMessage }}</p>
    </div>

    <div class="bg-gray-50 dark:bg-white/5 px-6 py-4 flex items-center justify-between">
      <button
        type="button"
        class="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
        @click="back"
      >
        <AppIcon name="chevron-right" :size="20" />
        قبلی
      </button>
      <button
        type="button"
        class="flex items-center gap-2 px-8 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-primary-container transition-all shadow-md shadow-primary/20"
        @click="submit"
      >
        ثبت کسب‌وکار
        <AppIcon name="check" :size="20" />
      </button>
    </div>
  </div>
</template>
