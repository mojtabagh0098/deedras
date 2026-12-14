<script setup lang="ts">
const props = withDefaults(defineProps<{ modelValue: boolean }>(), {
  modelValue: false
})

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
const { showToast } = useToast()

interface Place {
  id: number | null
  name: string
  category: string
  address: string
  rating: number | null
}

const selectedLocation = ref<Place>({
  id: null,
  name: '',
  category: '',
  address: '',
  rating: null
})

const selectedRating = ref(3)
const selectedChips = ref<string[]>([])
const reviewText = ref('')
const showImageUploader = ref(false)
const showDetailedRating = ref(false)

const positiveChips = [
  'کیفیت عالی', 'قیمت مناسب', 'محیط دلنشین',
  'برخورد عالی کارکنان', 'سرعت خدمات', 'تمیزی', 'دسترسی مناسب'
]
const negativeChips = [
  'قیمت بالا', 'کیفیت پایین', 'رفتار نامناسب',
  'شلوغی بیش از حد', 'نظافت ضعیف', 'تاخیر در خدمات', 'دسترسی ضعیف'
]
const mixedChips = [
  'کیفیت متوسط', 'قیمت نسبتاً بالا', 'محیط معمولی', 'نیاز به بهبود'
]

const chipsTitle = computed(() => {
  if (selectedRating.value >= 4) return 'چه چیزی را بیشتر دوست داشتید؟'
  if (selectedRating.value <= 2) return 'بزرگ‌ترین مشکل چه بود؟'
  return 'چه مواردی قابل توجه بود؟'
})

const currentChips = computed(() => {
  if (selectedRating.value >= 4) return positiveChips
  if (selectedRating.value <= 2) return negativeChips
  return mixedChips
})

function toggleChip(chip: string) {
  if (selectedChips.value.includes(chip)) {
    selectedChips.value = selectedChips.value.filter(item => item !== chip)
  } else {
    selectedChips.value.push(chip)
  }
}

function closeModal() {
  emit('update:modelValue', false)
}

function openNewPlace() {
  closeModal()
  showToast('برای افزودن مکان جدید به صفحه کسب‌وکار منتقل شدید')
  navigateTo('/add-biz')
}

function publish() {
  if (!selectedLocation.value.id) {
    showToast('لطفاً ابتدا مکان را انتخاب کنید', 'error')
    return
  }
  if (!reviewText.value.trim()) {
    showToast('لطفاً متن تجربه خود را بنویسید', 'error')
    return
  }
  showToast('تجربه شما با موفقیت ثبت شد')
  closeModal()
}

watch(() => props.modelValue, (val) => {
  if (import.meta.client) {
    document.body.style.overflow = val ? 'hidden' : ''
  }
  if (val) {
    selectedRating.value = 3
    selectedChips.value = []
    reviewText.value = ''
    showImageUploader.value = false
    showDetailedRating.value = false
  }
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
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        @click.self="closeModal"
      >
        <div class="relative z-10 w-full max-w-2xl flex flex-col animate-in zoom-in-95 duration-300" @click.stop>
          <div class="bg-white rounded-xl px-[24px] py-[20px] shadow-lg border border-gray-100 overflow-hidden flex flex-col max-h-[90vh]">
            <header class="flex justify-between items-center p-gutter shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-12 h-12 rounded-full overflow-hidden border border-light bg-surface-container">
                  <img alt="سارا محمدی" class="w-full h-full object-cover" src="/img/avatar/ionibowcher.png">
                </div>
                <div>
                  <h2 class="font-body-lg text-body-lg text-on-surface font-semibold">سارا محمدی</h2>
                  <button
                    type="button"
                    class="flex items-center gap-1 text-on-surface-variant font-label-md text-label-md mt-1 hover:bg-surface-container-low px-2 py-1 rounded-DEFAULT transition-colors"
                    @click="showToast('تجربه شما به‌صورت عمومی نمایش داده می‌شود')"
                  >
                    <AppIcon name="eye" :size="16" />
                    عمومی
                    <AppIcon name="chevron-left" :size="16" />
                  </button>
                </div>
              </div>
              <button
                aria-label="بستن"
                class="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface-variant"
                @click="closeModal"
              >
                <AppIcon name="close" :size="22" />
              </button>
            </header>

            <main class="flex-1 overflow-y-auto p-gutter flex flex-col gap-4">
              <div class="mt-2" id="location-container">
                <ReviewStepsLocationSearch v-model="selectedLocation" @add-new-place="openNewPlace" />
              </div>

              <div class="flex flex-col items-center">
                <label class="text-title-sm font-bold text-on-surface mb-3">امتیاز شما</label>
                <StarRating v-model="selectedRating" :size="42" />
              </div>

              <div class="space-y-3">
                <label class="text-label-md font-bold text-on-surface block">{{ chipsTitle }}</label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="chip in currentChips"
                    :key="chip"
                    type="button"
                    class="px-4 py-2.5 rounded-full text-sm transition-all border"
                    :class="selectedChips.includes(chip)
                      ? 'bg-primary text-white border-primary'
                      : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low hover:border-primary/30'"
                    @click="toggleChip(chip)"
                  >
                    {{ chip }}
                  </button>
                </div>
              </div>

              <textarea
                v-model="reviewText"
                class="w-full min-h-[150px] resize-none border-2 border-gray-200 rounded-lg outline-none focus:ring-0 font-body-lg text-body-lg text-on-surface placeholder:text-outline p-3 bg-transparent"
                placeholder="تجربه واقعی‌ات رو با جزئیات بنویس. مثلاً چطور بود غذا، سرویس، قیمت، جو و ..."
              />

              <Transition name="slide">
                <div v-if="showDetailedRating" class="mt-2">
                  <ReviewStepsDetailedRating />
                </div>
              </Transition>

              <Transition name="slide">
                <div v-if="showImageUploader" class="mt-2">
                  <ReviewStepsImageUploader />
                </div>
              </Transition>
            </main>

            <footer class="p-gutter border-t border-light flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-faint pt-2 mt-2 shrink-0">
              <div class="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 hide-scrollbar">
                <button
                  type="button"
                  class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant group"
                  :class="{ 'text-primary': showImageUploader }"
                  @click="showImageUploader = !showImageUploader"
                >
                  <AppIcon name="image" :size="22" />
                  <span class="font-label-md text-label-md hidden md:inline">افزودن تصویر</span>
                </button>
                <button
                  type="button"
                  class="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant group"
                  :class="{ 'text-primary': showDetailedRating }"
                  @click="showDetailedRating = !showDetailedRating"
                >
                  <AppIcon name="star" :size="22" />
                  <span class="font-label-md text-label-md hidden md:inline">امتیاز جزئی</span>
                </button>
              </div>
              <button
                type="button"
                class="w-full sm:w-auto bg-primary-container text-on-primary px-6 py-2.5 rounded-lg font-body-md text-body-md font-semibold hover:bg-primary transition-colors shadow-sm whitespace-nowrap"
                @click="publish"
              >
                انتشار تجربه
              </button>
            </footer>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: all .25s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  transform: scale(.96);
}
</style>
