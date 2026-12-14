<script setup lang="ts">
const props = defineProps<{ phone: string }>()
const emit = defineEmits<{
  verify: [code: string]
  resend: []
  back: []
}>()

const OTP_LENGTH = 6

const otpDigits = ref<string[]>(Array(OTP_LENGTH).fill(''))
const inputRefs = ref<HTMLInputElement[]>([])
const resendTimer = ref(120)
const canResend = ref(false)
let timerInterval: ReturnType<typeof setInterval> | null = null

const otpCode = computed(() => otpDigits.value.join(''))

const formattedPhone = computed(() => {
  const value = props.phone || ''
  if (value.length !== 11) return value
  return `${value.slice(0, 4)} ${value.slice(4, 7)} ${value.slice(7)}`
})

function startResendTimer() {
  canResend.value = false
  resendTimer.value = 120
  if (timerInterval) clearInterval(timerInterval)

  timerInterval = setInterval(() => {
    resendTimer.value--
    if (resendTimer.value <= 0) {
      if (timerInterval) clearInterval(timerInterval)
      canResend.value = true
    }
  }, 1000)
}

onMounted(() => {
  startResendTimer()
  nextTick(() => inputRefs.value[0]?.focus())
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
})

function handleInput(index: number, event: Event) {
  const target = event.target as HTMLInputElement
  const value = target.value.replace(/\D/g, '').slice(-1)

  otpDigits.value[index] = value
  target.value = value

  if (value && index < OTP_LENGTH - 1) {
    nextTick(() => inputRefs.value[index + 1]?.focus())
  }
}

function handleKeyDown(index: number, event: KeyboardEvent) {
  const target = event.target as HTMLInputElement

  if (event.key === 'Backspace' && !target.value && index > 0) {
    otpDigits.value[index - 1] = ''
    nextTick(() => inputRefs.value[index - 1]?.focus())
  } else if (event.key === 'ArrowLeft' && index > 0) {
    nextTick(() => inputRefs.value[index - 1]?.focus())
  } else if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
    nextTick(() => inputRefs.value[index + 1]?.focus())
  } else if (event.key === 'Enter' && otpCode.value.length === OTP_LENGTH) {
    verifyOtp()
  }
}

function handlePaste(event: ClipboardEvent) {
  event.preventDefault()
  const digits = (event.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, OTP_LENGTH)

  digits.split('').forEach((digit, index) => {
    otpDigits.value[index] = digit
  })

  nextTick(() => inputRefs.value[Math.min(digits.length, OTP_LENGTH - 1)]?.focus())
}

function verifyOtp() {
  if (otpCode.value.length !== OTP_LENGTH) return
  emit('verify', otpCode.value)
}

function resendCode() {
  if (!canResend.value) return
  otpDigits.value = Array(OTP_LENGTH).fill('')
  emit('resend')
  startResendTimer()
  nextTick(() => inputRefs.value[0]?.focus())
}
</script>

<template>
  <div key="otp">
    <div class="text-center space-y-3 pt-6">
      <h2 class="text-[#121117] dark:text-white text-[28px] font-bold leading-tight tracking-tight">
        کد تایید را وارد کنید
      </h2>
      <p class="text-[#6a6487] dark:text-gray-400 text-sm font-normal leading-relaxed">
        کد ۶ رقمی ارسال شده به شماره
        <span class="font-numbers font-bold text-[#121117] dark:text-gray-200 dir-ltr inline-block mx-1">{{ formattedPhone }}</span>
        را وارد نمایید.
      </p>
    </div>

    <div class="px-8 py-8 w-full">
      <div class="flex justify-center" dir="ltr">
        <fieldset class="relative flex gap-2">
          <input
            v-for="(digit, index) in otpDigits"
            :key="index"
            :ref="el => { if (el) inputRefs[index] = el as HTMLInputElement }"
            v-model="otpDigits[index]"
            autocomplete="one-time-code"
            class="font-numbers flex h-16 w-12 text-center rounded-xl bg-background-light dark:bg-surface-dark border-2 border-transparent focus:border-primary focus:bg-white dark:focus:bg-[#141121] focus:ring-4 focus:ring-primary/10 text-[#121117] dark:text-white text-2xl font-bold leading-normal outline-none transition-all duration-200 placeholder-gray-300 dark:placeholder-gray-600 caret-primary"
            maxlength="1"
            placeholder="-"
            type="tel"
            inputmode="numeric"
            pattern="[0-9]*"
            @input="handleInput(index, $event)"
            @keydown="handleKeyDown(index, $event)"
            @paste="handlePaste"
          >
        </fieldset>
      </div>
    </div>

    <div class="bg-white dark:bg-[#141121] px-8 pb-8 flex flex-col gap-6">
      <div class="flex items-center justify-between text-sm">
        <div class="flex items-center gap-2 bg-background-light dark:bg-surface-dark px-3 py-1.5 rounded-lg">
          <AppIcon name="bell" :size="18" class="text-[#6a6487] dark:text-gray-400" />
          <span class="font-numbers font-bold text-[#121117] dark:text-white pt-0.5">
            {{ Math.floor(resendTimer / 60) }}:{{ (resendTimer % 60).toString().padStart(2, '0') }}
          </span>
        </div>
        <div class="flex gap-4">
          <button
            type="button"
            class="text-[#6a6487] dark:text-gray-400 font-medium hover:text-primary transition-colors text-xs sm:text-sm"
            @click="emit('back')"
          >
            تغییر شماره
          </button>
          <div class="w-px h-4 bg-gray-200 dark:bg-gray-700 my-auto" />
          <button
            type="button"
            :disabled="!canResend"
            class="text-primary font-bold hover:text-[#2f1699] transition-colors text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            @click="resendCode"
          >
            ارسال مجدد کد
          </button>
        </div>
      </div>

      <button
        type="button"
        :disabled="otpCode.length !== OTP_LENGTH"
        class="group flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl h-12 px-5 bg-primary hover:bg-[#2f1699] text-white transition-all duration-300 shadow-lg shadow-primary/25 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        @click="verifyOtp"
      >
        <span class="text-base font-bold leading-normal tracking-wide">تایید و ادامه</span>
        <svg class="rotate-180" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#fff">
          <path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" />
        </svg>
      </button>
    </div>
  </div>
</template>
