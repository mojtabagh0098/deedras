<script setup>
const criteria = ref([
  { key: 'quality', label: 'کیفیت خدمات / کالا', rating: 0 },
  { key: 'behavior', label: 'برخورد پرسنل', rating: 0 },
  { key: 'price', label: 'ارزش خرید نسبت به قیمت', rating: 0 },
  { key: 'environment', label: 'محیط و فضاسازی', rating: 0 }
])
</script>

<template>
  <div class="bg-slate-50/80 border border-slate-200/60 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
    <div v-for="(item, idx) in criteria" :key="item.key" class="flex items-center justify-between py-1">
      <span class="text-xs font-medium text-slate-600">{{ item.label }}</span>
      <StarRating v-model="criteria[idx].rating" :size="20" />
    </div>
  </div>
</template>
