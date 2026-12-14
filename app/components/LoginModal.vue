<script setup lang="ts">
import Step1Phone from '~/components/LoginSteps/Step1Phone.vue'
import Step2Otp from '~/components/LoginSteps/Step2Otp.vue'
import Step3Register from '~/components/LoginSteps/Step3Register.vue'
import Step4Forgot from '~/components/LoginSteps/Step4Forgot.vue'

const props = defineProps({ modelValue: Boolean })
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  authSuccess: [user: { phone: string; name?: string; email?: string }]
}>()

const STORAGE_KEY = 'deedras_user'

const step = ref(1)
const phone = ref('')
const errorMessage = ref('')
const successMessage = ref('')

const progress = computed(() => (step.value / 4) * 100)

function close() {
  emit('update:modelValue', false)
}

function reset() {
  step.value = 1
  errorMessage.value = ''
  successMessage.value = ''
}

function readUser() {
  if (!import.meta.client) return null
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  } catch {
    return null
  }
}

function handlePhoneSubmit(value: string) {
  phone.value = value
  errorMessage.value = ''
  successMessage.value = ''
  step.value = 2
}

function handleVerify(code: string) {
  errorMessage.value = ''

  if (code !== '123456') {
    errorMessage.value = 'کد وارد شده صحیح نیست.'
    return
  }

  const user = readUser()
  if (user) {
    emit('authSuccess', user)
    close()
    return
  }

  step.value = 3
}

function handleResend() {
  errorMessage.value = ''
  successMessage.value = 'کد تایید جدید ارسال شد.'
}

function handleRegister(payload: { name: string; email: string; password: string }) {
  const user = { phone: phone.value, name: payload.name, email: payload.email }

  if (import.meta.client) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }

  emit('authSuccess', user)
  close()
}

function handleForgot(payload: { password: string }) {
  const user = readUser()

  if (import.meta.client) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...(user || { phone: phone.value }), password: payload.password }))
  }

  successMessage.value = 'رمز عبور شما به‌روزرسانی شد.'
  step.value = 1
}

watch(() => props.modelValue, (open) => {
  if (open) reset()
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

onUnmounted(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        @click.self="close"
      >
        <div class="relative z-10 w-full max-w-[440px] flex flex-col animate-in zoom-in-95 duration-300" @click.stop>
          <div class="bg-white dark:bg-[#1e1e2d] rounded-xl shadow-lg border border-gray-100 dark:border-[#2d2d42] overflow-hidden">
            <div class="flex items-center justify-between px-6 py-5 border-b border-gray-50 dark:border-white/5">
              <button
                type="button"
                aria-label="بستن"
                class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-full p-1 -mr-2"
                @click="close"
              >
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor">
                  <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
                </svg>
              </button>
              <div class="flex items-center gap-2 mx-auto">
                <svg class="fill-primary" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
                  <path d="M235.48-395.48h138.39l184.74-184.74q10.69-10.69 15.76-23.89 5.06-13.19 5.06-26.74 0-13.54-5.56-26.3-5.57-12.76-15.26-23.46l-36.57-37.43q-10.69-10.7-23.77-16.05-13.07-5.34-27.33-5.34-13.07 0-26.27 5.34-13.19 5.35-23.89 15.48l-185.3 184.74v138.39Zm272.65-235.65-37-37 37 37ZM306.78-466.78v-38l80.65-80.09 19.44 18 18 19.44-80.09 80.65h-38Zm100.09-100.09 18 19.44-37.44-37.44 19.44 18Zm52 171.39h265.65v-80H538.87l-80 80ZM60.78-60.78v-732.44q0-44.3 30.85-75.15 30.85-30.85 75.15-30.85h626.44q44.3 0 75.15 30.85 30.85 30.85 30.85 75.15v466.44q0 44.3-30.85 75.15-30.85 30.85-75.15 30.85H220.78l-160 160Zm126-266h606.44v-466.44H166.78v486l20-19.56Zm-20 0v-466.44 466.44Z" />
                </svg>
                <span class="text-primary font-bold text-xl tracking-tight">دیدرس</span>
              </div>
              <div class="w-8" />
            </div>

            <Transition name="step" mode="out-in">
              <Step1Phone
                v-if="step === 1"
                key="phone"
                :phone="phone"
                @update:phone="phone = $event"
                @submit="handlePhoneSubmit"
              />
              <Step2Otp
                v-else-if="step === 2"
                key="otp"
                :phone="phone"
                @verify="handleVerify"
                @resend="handleResend"
                @back="step = 1"
              />
              <Step3Register
                v-else-if="step === 3"
                key="register"
                :phone="phone"
                @submit="handleRegister"
                @back="step = 2"
              />
              <Step4Forgot
                v-else
                key="forgot"
                :phone="phone"
                @submit="handleForgot"
                @back="step = 1"
              />
            </Transition>

            <div class="px-6 pb-3 space-y-1 text-center">
              <p v-if="errorMessage" class="text-red-600 text-sm">{{ errorMessage }}</p>
              <p v-if="successMessage" class="text-emerald-600 text-sm">{{ successMessage }}</p>
              <button
                v-if="step === 1"
                type="button"
                class="text-xs text-gray-500 hover:text-primary transition-colors"
                @click="step = 4"
              >
                رمز عبور را فراموش کرده‌اید؟
              </button>
            </div>

            <div class="h-1.5 bg-gray-200 dark:bg-gray-800">
              <div class="h-full bg-primary transition-all duration-500" :style="{ width: `${progress}%` }" />
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.step-enter-active,
.step-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.step-enter-from,
.step-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
