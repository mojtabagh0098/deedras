<script setup lang="ts">
useHead({ title: 'تنظیمات' })

const { showToast } = useToast()

const settings = reactive({
  pushNotifications: true,
  emailNotifications: false,
  publicProfile: true,
  showLocation: false
})

const items = [
  { key: 'pushNotifications', title: 'اعلان‌های پوش', desc: 'دریافت اعلان برای پسندیدن و نظرها' },
  { key: 'emailNotifications', title: 'اعلان ایمیلی', desc: 'خلاصه هفتگی فعالیت‌ها' },
  { key: 'publicProfile', title: 'پروفایل عمومی', desc: 'نمایش پروفایل برای سایر کاربران' },
  { key: 'showLocation', title: 'نمایش موقعیت', desc: 'نمایش شهر شما در پروفایل' }
] as const

function toggle(key: keyof typeof settings) {
  settings[key] = !settings[key]
}

function save() {
  showToast('تنظیمات با موفقیت ذخیره شد')
}
</script>

<template>
  <main class="col-span-1 lg:col-span-10 flex-1 flex justify-center py-10 px-4 lg:px-0">
    <div class="w-full max-w-[760px] flex flex-col gap-6">
      <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
        <h1 class="text-2xl font-bold text-primary mb-2">تنظیمات</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">ترجیحات حساب و اعلان‌های خود را مدیریت کنید.</p>
      </div>

      <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col divide-y divide-gray-100 dark:divide-gray-800">
        <div v-for="item in items" :key="item.key" class="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
          <div>
            <p class="text-sm font-bold text-on-surface">{{ item.title }}</p>
            <p class="text-xs text-gray-500 mt-1">{{ item.desc }}</p>
          </div>
          <button
            type="button"
            role="switch"
            :aria-checked="settings[item.key]"
            class="relative w-12 h-6 rounded-full transition-colors shrink-0"
            :class="settings[item.key] ? 'bg-primary' : 'bg-gray-300'"
            @click="toggle(item.key)"
          >
            <span
              class="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all"
              :class="settings[item.key] ? 'right-0.5' : 'right-6'"
            />
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <RouterLink to="/profile" class="text-sm text-gray-500 hover:text-primary">بازگشت به پروفایل</RouterLink>
        <button type="button" class="bg-primary text-white px-8 h-12 rounded-lg font-bold hover:bg-primary-container transition-colors" @click="save">
          ذخیره تغییرات
        </button>
      </div>
    </div>
  </main>
</template>
