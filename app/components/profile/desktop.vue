<script setup lang="ts">
const { showToast } = useToast()

const activeTab = ref('تجربه‌ها')
const tabs = ['تجربه‌ها', 'ذخیره‌ها', 'نظرات']
const isFollowing = ref(false)

const stats = [
  { label: 'تجربه‌ها', value: '۴۲' },
  { label: 'دنبال‌کننده', value: '۱.۲k' },
  { label: 'دنبال‌شونده', value: '۸۵۰' }
]

const suggestedUsers = [
  { name: 'سارا احمدی', role: 'متخصص معماری', avatar: '/img/avatar/asiyajavayant.png' },
  { name: 'نیما راد', role: 'عکاس شهر', avatar: '/img/avatar/xuxuefeng.png' },
  { name: 'مریم سلطانی', role: 'منتقد غذا', avatar: '/img/avatar/onyamalimba.png' }
]

function toggleFollow() {
  isFollowing.value = !isFollowing.value
  showToast(isFollowing.value ? 'آرش راد را دنبال می‌کنید' : 'دنبال‌کردن لغو شد')
}

function followUser(name: string) {
  showToast(`${name} دنبال شد`)
}
</script>

<template>
  <div class="col-span-6 flex flex-col gap-6 py-6">
    <section class="bg-surface-container-lowest border border-outline-variant rounded-3xl overflow-hidden shadow-sm">
      <div class="h-40 w-full overflow-hidden">
        <img alt="کاور پروفایل" class="w-full h-full object-cover" src="/img/biz/1.webp">
      </div>
      <div class="px-6 pb-6">
        <div class="flex justify-between items-end -mt-12 mb-4">
          <img
            alt="آواتار آرش راد"
            class="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
            src="/img/avatar/ionibowcher.png"
          >
          <div class="flex items-center gap-3 pb-2">
            <button
              type="button"
              class="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface hover:bg-surface-container-low transition-colors"
              aria-label="اشتراک‌گذاری پروفایل"
              @click="showToast('لینک پروفایل کپی شد')"
            >
              <AppIcon name="chevron-left" :size="20" />
            </button>
            <button
              type="button"
              class="px-6 py-2 rounded-full font-medium text-sm transition-colors shadow-sm"
              :class="isFollowing ? 'bg-surface-container-high text-on-surface' : 'bg-primary text-white hover:bg-primary-container'"
              @click="toggleFollow"
            >{{ isFollowing ? 'دنبال می‌کنید' : 'دنبال کردن' }}</button>
          </div>
        </div>

        <h1 class="text-2xl font-bold text-on-surface">آرش راد</h1>
        <p class="text-sm text-on-surface-variant mt-1">@arash_rad</p>
        <p class="text-sm text-on-surface leading-relaxed mt-3">
          علاقه‌مند به کشف فضاهای شهری و تجربه‌های جدید.<br>
          راهنمای محلی در حوزه کافه‌گردی و هنر مدرن. 📍 تهران
        </p>

        <div class="flex items-center justify-around border-t border-outline-variant/50 mt-5 pt-4">
          <div v-for="stat in stats" :key="stat.label" class="text-center flex-1">
            <div class="text-lg font-bold text-on-surface">{{ stat.value }}</div>
            <div class="text-xs text-on-surface-variant mt-1">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <div class="flex border-b border-outline-variant">
      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        class="flex-1 py-3 text-sm text-center border-b-2 transition-colors"
        :class="activeTab === tab
          ? 'font-bold text-primary border-primary'
          : 'font-medium text-on-surface-variant hover:text-on-surface border-transparent'"
        @click="activeTab = tab"
      >{{ tab }}</button>
    </div>

    <div v-if="activeTab === 'تجربه‌ها'" class="flex flex-col gap-6">
      <ReviewsReviewCard :experience="{
        id: 'exp-123',
        user: { name: 'آرش راد', avatar: '/img/avatar/ionibowcher.png', verified: true },
        rating: 4.5,
        timeAgo: '۲ ساعت پیش',
        text: 'امروز برای صبحانه رفتم کافه ونوس. فضای داخلی فوق‌العاده دنج بود و برخورد پرسنل هم خیلی محترمانه. پنکیک‌هاشون رو حتما پیشنهاد می‌کنم!',
        image: '/img/biz/review-image.png',
        business: {
          id: 'cafe-venus',
          name: 'کافه رستوران ونوس',
          logo: '/img/biz/4.webp',
          rating: 4.8,
          category: 'کافه و رستوران',
          location: 'ولیعصر'
        },
        stats: { useful: 243, comments: 3, reposts: 1 }
      }" />
    </div>

    <EmptyState
      v-else-if="activeTab === 'ذخیره‌ها'"
      title="هنوز تجربه‌ای ذخیره نکرده‌اید."
      description="مکان‌ها و تجربه‌های جذابی که دوست دارید بعدا دوباره ببینید را اینجا ذخیره کنید."
    >
      <template #actions>
        <RouterLink to="/explore" class="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold">کاوش</RouterLink>
      </template>
    </EmptyState>

    <EmptyState
      v-else
      title="هنوز نظری ثبت نکرده‌اید."
      description="نظرات شما به دیگران برای انتخاب بهتر کمک می‌کند."
    >
      <template #actions>
        <RouterLink to="/explore" class="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold">مشاهده کسب‌وکارها</RouterLink>
      </template>
    </EmptyState>
  </div>

  <div class="col-span-4 flex flex-col gap-6 py-6 sticky top-0">
    <SearchBar :button="false" placeholder="جستجو برای مکان، تجربه، یا افراد..." />

    <div class="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4">
      <h2 class="text-lg font-bold text-on-surface">پیشنهاد برای شما</h2>
      <div class="flex flex-col gap-4">
        <div v-for="user in suggestedUsers" :key="user.name" class="flex items-center gap-3">
          <img :alt="user.name" class="w-12 h-12 rounded-full object-cover" :src="user.avatar">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-bold text-on-surface truncate">{{ user.name }}</p>
            <p class="text-xs text-on-surface-variant truncate">{{ user.role }}</p>
          </div>
          <button
            type="button"
            class="text-xs font-bold text-primary border border-outline-variant rounded-full px-3 py-1 hover:bg-surface-container-low transition-colors"
            @click="followUser(user.name)"
          >دنبال کردن</button>
        </div>
      </div>
    </div>

    <FooterLinks />
  </div>
</template>
