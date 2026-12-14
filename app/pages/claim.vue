<script setup lang="ts">
const { showToast } = useToast()

const form = reactive({
  business: '',
  fullName: '',
  phone: '',
  email: '',
  role: 'مالک',
  description: ''
})

const errors = reactive<Record<string, string>>({})
const isSubmitting = ref(false)
const isDone = ref(false)

const roles = ['مالک', 'مدیر', 'نماینده قانونی']

function validate() {
  Object.keys(errors).forEach(key => delete errors[key])

  if (form.business.trim().length < 3) errors.business = 'نام کسب‌وکار را وارد کنید.'
  if (form.fullName.trim().length < 3) errors.fullName = 'نام و نام خانوادگی را وارد کنید.'
  if (!/^09\d{9}$/.test(form.phone)) errors.phone = 'شماره موبایل معتبر نیست.'
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'ایمیل معتبر نیست.'

  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) return

  isSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 800))
  isSubmitting.value = false
  isDone.value = true
  showToast('درخواست مالکیت ثبت شد')
}
</script>

<template>
  <main class="col-span-1 lg:col-span-10 flex-1 flex justify-center py-10 px-4 lg:px-0">
    <div class="w-full max-w-[720px] flex flex-col gap-8">
      <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 class="text-2xl font-bold text-primary mb-2">درخواست مالکیت کسب‌وکار</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          اگر مالک یا مدیر این کسب‌وکار هستید، فرم زیر را تکمیل کنید تا دسترسی مدیریت پروفایل برای شما فعال شود.
        </p>
      </div>

      <div v-if="isDone" class="bg-white dark:bg-gray-900 rounded-xl p-8 shadow-sm border border-gray-100 dark:border-gray-800 text-center space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <AppIcon name="check" :size="32" />
        </div>
        <h2 class="text-xl font-bold">درخواست شما ثبت شد</h2>
        <p class="text-sm text-gray-500">
          کارشناسان دیدرس پس از بررسی مدارک، نتیجه را از طریق شماره {{ form.phone }} اطلاع می‌دهند.
        </p>
        <RouterLink to="/" class="inline-block bg-primary text-white px-8 py-3 rounded-lg font-bold">بازگشت به خانه</RouterLink>
      </div>

      <form v-else class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col gap-5" @submit.prevent="submit">
        <label class="flex flex-col gap-2">
          <span class="text-sm font-semibold">نام کسب‌وکار</span>
          <input v-model="form.business" class="h-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="مثلاً کافه رستوران ونوس" type="text">
          <span v-if="errors.business" class="text-xs text-red-600">{{ errors.business }}</span>
        </label>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold">نام و نام خانوادگی</span>
            <input v-model="form.fullName" class="h-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="مثلاً سارا احمدی" type="text">
            <span v-if="errors.fullName" class="text-xs text-red-600">{{ errors.fullName }}</span>
          </label>
          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold">شماره موبایل</span>
            <input v-model="form.phone" class="h-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm text-left focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" dir="ltr" maxlength="11" placeholder="09123456789" type="tel">
            <span v-if="errors.phone" class="text-xs text-red-600">{{ errors.phone }}</span>
          </label>
          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold">ایمیل (اختیاری)</span>
            <input v-model="form.email" class="h-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm text-left focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" dir="ltr" placeholder="you@example.com" type="email">
            <span v-if="errors.email" class="text-xs text-red-600">{{ errors.email }}</span>
          </label>
          <label class="flex flex-col gap-2">
            <span class="text-sm font-semibold">نقش شما</span>
            <select v-model="form.role" class="h-12 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none">
              <option v-for="role in roles" :key="role" :value="role">{{ role }}</option>
            </select>
          </label>
        </div>

        <label class="flex flex-col gap-2">
          <span class="text-sm font-semibold">توضیحات (اختیاری)</span>
          <textarea v-model="form.description" class="min-h-[110px] rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="مدارک یا توضیحاتی که به تایید سریع‌تر کمک می‌کند..." />
        </label>

        <div class="flex items-center justify-between pt-2">
          <RouterLink to="/" class="text-sm text-gray-500 hover:text-gray-700">انصراف</RouterLink>
          <button
            type="submit"
            :disabled="isSubmitting"
            class="bg-primary text-white px-8 h-12 rounded-lg font-bold hover:bg-primary-container transition-colors disabled:opacity-60"
          >{{ isSubmitting ? 'در حال ارسال...' : 'ارسال درخواست' }}</button>
        </div>
      </form>
    </div>
  </main>
</template>
