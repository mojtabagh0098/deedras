<script setup>
import Step1Details from '~/components/biz-steps/Step1Details.vue'
import Step2Location from '~/components/biz-steps/Step2Location.vue'
import Step3Contacts from '~/components/biz-steps/Step3Contacts.vue'

const step = ref(1)
const isDone = ref(false)

const stepMeta = [
  { title: 'اطلاعات اولیه کسب و کار', hint: 'گام‌های بعدی: تعیین موقعیت مکانی و ثبت نهایی جزئیات' },
  { title: 'موقعیت مکانی و آدرس', hint: 'گام بعدی: اطلاعات تماس و شبکه‌های اجتماعی' },
  { title: 'اطلاعات تماس و شبکه‌های اجتماعی', hint: 'پس از ثبت، پروفایل کسب‌وکار شما در دیدرس نمایش داده می‌شود' }
]

const currentMeta = computed(() => stepMeta[step.value - 1])
const progressWidth = computed(() => `${(step.value / 3) * 100}%`)

const currentStepComponent = computed(() => {
  if (step.value === 1) return Step1Details
  if (step.value === 2) return Step2Location
  if (step.value === 3) return Step3Contacts
  return null
})

function finish() {
  isDone.value = true
}
</script>
<template>
    <main class="col-span-1 lg:col-span-10 flex-1 flex justify-center py-10 px-4 lg:px-0">
        <div class="w-full max-w-[720px] flex flex-col gap-8">
            <!-- ProgressBar -->
            <div class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                <div class="flex flex-col gap-4">
                    <div class="flex justify-between items-center">
                        <p class="text-base font-bold text-primary">مرحله {{ step }}: {{ currentMeta.title }}</p>
                        <p class="text-sm font-medium text-gray-500">{{ step }} از ۳</p>
                    </div>
                    <div class="h-2.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                        <div class="h-full rounded-full bg-primary transition-all duration-500" :style="{ width: progressWidth }"></div>
                    </div>
                    <p class="text-gray-500 dark:text-gray-400 text-sm">{{ currentMeta.hint }}</p>
                </div>
            </div>
            <!-- Form Card -->
            <div v-if="isDone" class="bg-white dark:bg-gray-900 rounded-xl p-10 shadow-sm border border-gray-100 dark:border-gray-800 text-center space-y-4">
                <div class="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <AppIcon name="check" :size="32" />
                </div>
                <h2 class="text-xl font-bold">کسب‌وکار شما ثبت شد</h2>
                <p class="text-sm text-gray-500">پس از تایید کارشناسان، پروفایل شما در دیدرس منتشر می‌شود.</p>
                <div class="flex items-center justify-center gap-3">
                    <RouterLink to="/" class="bg-primary text-white px-6 py-2.5 rounded-lg font-bold">بازگشت به خانه</RouterLink>
                    <RouterLink to="/explore" class="border border-gray-200 px-6 py-2.5 rounded-lg font-bold">مشاهده کسب‌وکارها</RouterLink>
                </div>
            </div>
            <ClientOnly v-else>
                <Transition name="step" mode="out-in" appear>
                    <component :is="currentStepComponent" :key="step" @update:step="step = $event" @submit="finish" />
                </Transition>
            </ClientOnly>
            <!-- Footer Hint -->
            <div class="flex justify-center items-center gap-2 text-gray-400 text-sm">
                <span class="material-symbols-outlined text-base">verified_user</span>
                <span>تمامی اطلاعات شما نزد دیدرس محفوظ است.</span>
            </div>
        </div>
    </main>
</template>
