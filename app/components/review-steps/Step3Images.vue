<script setup lang="ts">
const MAX_IMAGES = 5

const images = ref<string[]>([])
const inputRef = ref<HTMLInputElement | null>(null)

function onFileChange(event: Event) {
  const files = (event.target as HTMLInputElement).files
  if (!files) return

  Array.from(files).slice(0, MAX_IMAGES - images.value.length).forEach((file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      images.value.push(String(e.target?.result))
    }
    reader.readAsDataURL(file)
  })

  ;(event.target as HTMLInputElement).value = ''
}

function removeImage(index: number) {
  images.value.splice(index, 1)
}

function removeAll() {
  images.value = []
}
</script>

<template>
  <div class="p-6 flex flex-col gap-8" key="step3">
    <div class="flex flex-wrap justify-between gap-3 pt-6 pb-2">
      <div class="flex min-w-72 flex-col gap-2">
        <h1 class="text-[#0e111b] dark:text-white tracking-tight text-[28px] font-bold leading-tight">افزودن تصاویر</h1>
        <p class="text-[#505d95] dark:text-gray-400 text-sm font-normal leading-normal">
          تصاویر تجربه خود را با دیگران به اشتراک بگذارید تا بهتر تصمیم بگیرند.
        </p>
      </div>
      <span class="text-xs text-[#505d95] self-end">{{ images.length }} از {{ MAX_IMAGES }} تصویر</span>
    </div>

    <div class="flex flex-col">
      <div
        class="group flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-[#d1d5e6] dark:border-gray-600 hover:border-primary hover:bg-primary/5 transition-colors px-6 py-14 cursor-pointer relative"
        @click="inputRef?.click()"
      >
        <input
          ref="inputRef"
          accept="image/png, image/jpeg"
          class="hidden"
          multiple
          type="file"
          @change="onFileChange"
        >
        <div class="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
          <AppIcon name="image" :size="36" />
        </div>
        <div class="flex max-w-[480px] flex-col items-center gap-2 pointer-events-none">
          <p class="text-[#0e111b] dark:text-white text-lg font-bold leading-tight text-center">افزودن عکس</p>
          <p class="text-[#505d95] dark:text-gray-400 text-sm text-center">برای بارگذاری کلیک کنید یا عکس‌ها را اینجا بکشید</p>
          <p class="text-xs text-gray-400 mt-1">فرمت‌های مجاز: JPG, PNG (حداکثر ۵ مگابایت)</p>
        </div>
        <button
          type="button"
          class="pointer-events-none flex min-w-[84px] items-center justify-center rounded-lg h-10 px-6 bg-[#e8eaf3] dark:bg-gray-700 text-[#0e111b] dark:text-white text-sm font-bold group-hover:bg-primary group-hover:text-white transition-colors"
        >انتخاب فایل</button>
      </div>
    </div>

    <div class="flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <h3 class="text-[#0e111b] dark:text-white tracking-tight text-lg font-bold leading-tight">پیش‌نمایش تصاویر</h3>
        <button
          type="button"
          class="text-xs text-primary font-medium hover:underline disabled:opacity-40"
          :disabled="images.length === 0"
          @click="removeAll"
        >حذف همه</button>
      </div>

      <div v-if="images.length" class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="(image, index) in images"
          :key="index"
          class="relative group rounded-lg overflow-hidden aspect-square border border-gray-200 dark:border-gray-700 shadow-sm"
        >
          <img :src="image" alt="پیش‌نمایش تصویر تجربه" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
          <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button
              type="button"
              aria-label="حذف تصویر"
              class="bg-white/20 hover:bg-red-500 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
              @click="removeImage(index)"
            >
              <AppIcon name="trash" :size="16" />
            </button>
          </div>
          <div class="absolute top-2 right-2 bg-green-500 text-white text-[10px] px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1">
            <AppIcon name="check" :size="10" />
            آپلود شد
          </div>
        </div>
      </div>

      <p v-else class="text-sm text-[#505d95] dark:text-gray-400 text-center py-6 border border-dashed border-[#d1d5e6] dark:border-gray-700 rounded-xl">
        هنوز تصویری اضافه نکرده‌اید.
      </p>
    </div>
  </div>
</template>
