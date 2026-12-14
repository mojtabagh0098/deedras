<script setup lang="ts">
useHead({ title: 'تماس با ما' })

const { showToast } = useToast()
const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)

function submit() {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
    showToast('لطفاً همه فیلدها را تکمیل کنید', 'error')
    return
  }
  sent.value = true
  showToast('پیام شما ثبت شد؛ به‌زودی پاسخ می‌دهیم')
}
</script>

<template>
  <InfoPage title="تماس با ما" subtitle="سوال، پیشنهاد یا انتقادی دارید؟ برای ما بنویسید">
    <div v-if="sent" class="flex flex-col items-center gap-3 py-6 text-center">
      <div class="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
        <AppIcon name="check" :size="28" />
      </div>
      <p class="font-bold text-on-surface">پیام شما با موفقیت ارسال شد</p>
      <p class="text-sm text-gray-500">تیم پشتیبانی دیدرس در اولین فرصت پاسخ می‌دهد.</p>
    </div>
    <form v-else class="flex flex-col gap-4" @submit.prevent="submit">
      <label class="flex flex-col gap-2">
        <span class="text-sm font-semibold">نام شما</span>
        <input v-model="form.name" class="h-12 rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none focus:border-primary" placeholder="نام و نام خانوادگی" type="text">
      </label>
      <label class="flex flex-col gap-2">
        <span class="text-sm font-semibold">ایمیل</span>
        <input v-model="form.email" class="h-12 rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none focus:border-primary" placeholder="you@example.com" type="email" dir="ltr">
      </label>
      <label class="flex flex-col gap-2">
        <span class="text-sm font-semibold">پیام</span>
        <textarea v-model="form.message" class="min-h-[120px] rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary" placeholder="پیام خود را بنویسید..." />
      </label>
      <button type="submit" class="self-start bg-primary text-white px-8 h-12 rounded-lg font-bold hover:bg-primary-container transition-colors">
        ارسال پیام
      </button>
    </form>
  </InfoPage>
</template>
