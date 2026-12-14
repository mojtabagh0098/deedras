<script setup lang="ts">
const { showToast } = useToast()

const tab = ref<'all' | 'unread'>('all')
const query = ref('')

const notifications = ref([
  {
    id: 1,
    group: 'امروز',
    unread: true,
    link: '/p/shandiz',
    avatars: [
      '/img/avatar/ionibowcher.png',
      '/img/avatar/amyelsner.png',
      '/img/avatar/asiyajavayant.png'
    ],
    text: '<span class="font-bold">۱۲ نفر</span> تجربه شما را درباره <span class="font-medium text-primary">رستوران شاندیز</span> پسندیدند.'
  },
  {
    id: 2,
    group: 'امروز',
    unread: true,
    link: '/p/shandiz',
    avatars: ['/img/avatar/onyamalimba.png'],
    text: '<span class="font-bold">مریم سلطانی</span> برای تجربه شما نظر ثبت کرد.',
    quote: '"واقعا فضای خوبی داشت، ممنون بابت پیشنهاد عالی!"',
    actionLabel: 'پاسخ'
  },
  {
    id: 3,
    group: 'امروز',
    unread: false,
    link: '/p/viona',
    avatars: ['/img/avatar/xuxuefeng.png'],
    text: '<span class="font-bold">علی رضایی</span> تجربه جدیدی درباره <span class="font-medium">کافه ویونا</span> ثبت کرد.'
  },
  {
    id: 4,
    group: 'دیروز',
    unread: false,
    icon: 'trophy',
    text: 'تبریک! تجربه شما وارد تجربه‌های محبوب هفته شد.'
  },
  {
    id: 5,
    group: 'دیروز',
    unread: false,
    icon: 'bookmark',
    text: 'تجربه شما توسط <span class="font-bold">۱۸ نفر</span> ذخیره شد.'
  },
  {
    id: 6,
    group: 'این هفته',
    unread: false,
    icon: 'eye',
    text: 'تجربه شما <span class="font-bold">۳۵۰ بار</span> دیده شد.'
  }
])

const groups = computed(() => {
  const list = notifications.value.filter((item) => {
    const matchesTab = tab.value === 'all' || item.unread
    const plainText = item.text.replace(/<[^>]+>/g, '')
    const matchesQuery = !query.value.trim() || plainText.includes(query.value.trim())
    return matchesTab && matchesQuery
  })

  return ['امروز', 'دیروز', 'این هفته']
    .map(group => ({ group, items: list.filter(item => item.group === group) }))
    .filter(section => section.items.length > 0)
})

const unreadCount = computed(() => notifications.value.filter(item => item.unread).length)

function openNotification(item: typeof notifications.value[number]) {
  item.unread = false
  if (item.link) navigateTo(item.link)
}

function reply(item: typeof notifications.value[number]) {
  item.unread = false
  showToast('پاسخ شما ثبت شد')
}

function markAllRead() {
  notifications.value.forEach(item => { item.unread = false })
  showToast('همه اعلان‌ها خوانده شدند')
}

const suggestions = [
  { name: 'کافه رستوران ونوس', area: 'ولنجک، تهران', rating: '۴.۸', count: '۲۴۲', image: '/img/biz/4.webp' },
  { name: 'موزه هنرهای معاصر', area: 'تجریش، تهران', rating: '۴.۷', count: '۱۸۶', image: '/img/biz/123.jpg' },
  { name: 'مجموعه ورزشی انقلاب', area: 'جاده تندرستی، تهران', rating: '۴.۶', count: '۱۲۳', image: '/img/biz/2.webp' }
]

const trends = [
  { title: 'پاتوق‌های دانشجویی', meta: 'ترند در تهران · 2.3 هزار جستجو' },
  { title: 'صبحانه‌های تهران', meta: 'ترند در تهران · 2.3 هزار جستجو' }
]
</script>

<template>
  <div class="col-span-6 flex flex-col py-6 bg-white">
    <div class="flex items-center justify-between pb-4 border-b border-surface-variant">
      <div class="px-4">
        <h2 class="text-2xl font-bold text-display-sm text-on-surface">اعلان‌ها</h2>
        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ unreadCount }} اعلان خوانده‌نشده · آخرین به‌روزرسانی: امروز
        </p>
      </div>
      <button
        type="button"
        class="ml-4 text-xs font-medium text-primary hover:underline"
        @click="markAllRead"
      >علامت‌گذاری همه به‌عنوان خوانده‌شده</button>
    </div>

    <div class="flex border-b border-border-light sticky top-0 z-10 bg-white">
      <button
        type="button"
        class="flex-1 text-center py-4 border-b-4 transition-colors"
        :class="tab === 'all' ? 'font-bold text-text-main-light border-primary' : 'font-medium text-text-muted-light border-transparent hover:bg-gray-50'"
        @click="tab = 'all'"
      >همه</button>
      <button
        type="button"
        class="flex-1 text-center py-4 border-b-4 transition-colors"
        :class="tab === 'unread' ? 'font-bold text-text-main-light border-primary' : 'font-medium text-text-muted-light border-transparent hover:bg-gray-50'"
        @click="tab = 'unread'"
      >خوانده نشده</button>
    </div>

    <div class="divide-y divide-border-light">
      <template v-for="section in groups" :key="section.group">
        <div class="px-4 py-2 bg-background-light text-xs font-bold text-text-muted-light sticky top-[62px] z-10">
          {{ section.group }}
        </div>
        <NotificationsNotificationItem
          v-for="item in section.items"
          :key="item.id"
          :unread="item.unread"
          :avatars="item.avatars"
          :action-label="item.actionLabel"
          @open="openNotification(item)"
          @action="reply(item)"
        >
          <template v-if="item.icon" #icon>
            <span class="text-on-surface-variant">
              <AppIcon :name="item.icon" :size="28" />
            </span>
          </template>
          <p class="text-sm" v-html="item.text" />
          <p v-if="item.quote" class="text-sm text-text-muted-light mt-1 line-clamp-2">{{ item.quote }}</p>
        </NotificationsNotificationItem>
      </template>

      <div v-if="groups.length === 0" class="p-10 text-center text-sm text-text-muted-light">
        اعلانی با این شرایط پیدا نشد.
      </div>
    </div>
  </div>

  <div class="col-span-4 flex flex-col gap-6 py-6 sticky top-0">
    <SearchBar v-model="query" :button="false" placeholder="جستجو اعلان ها..." />

    <div class="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4">
      <h2 class="text-label-md text-lg font-label-md text-text-primary flex items-center gap-2">
        پیشنهادی برای شما
      </h2>
      <ul class="space-y-3">
        <li class="flex items-start gap-3">
          <div class="w-2 h-2 mt-1.5 rounded-full bg-primary flex-shrink-0" />
          <RouterLink to="/p/viona" class="text-sm hover:text-primary transition-colors">کافه ویونا تجربه جدید دارد</RouterLink>
        </li>
        <li class="flex items-start gap-3">
          <div class="w-2 h-2 mt-1.5 rounded-full bg-primary flex-shrink-0" />
          <RouterLink to="/explore" class="text-sm hover:text-primary transition-colors">لیست برترین کافه‌های انقلاب بروز شد</RouterLink>
        </li>
      </ul>
    </div>

    <div class="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4">
      <h2 class="text-label-md text-lg font-label-md text-text-primary flex items-center gap-2">
        پرجستجوترین‌ها
      </h2>
      <div class="flex flex-col gap-3">
        <RouterLink
          v-for="trend in trends"
          :key="trend.title"
          :to="{ path: '/explore', query: { q: trend.title } }"
          class="flex items-center justify-between group p-2 hover:bg-gray-50 rounded-xl transition-colors"
        >
          <div class="flex flex-col gap-2 text-body-sm text-on-surface-variant group-hover:text-primary transition-colors">
            <span class="font-body-sm text-body-sm font-bold">{{ trend.title }}</span>
            <span class="text-xs text-[#53646f] font-medium">{{ trend.meta }}</span>
          </div>
          <span class="text-on-surface-variant">
            <AppIcon name="search" :size="16" />
          </span>
        </RouterLink>
      </div>
    </div>

    <div class="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col">
      <h2 class="text-label-md text-lg font-label-md text-text-primary flex items-center gap-2">
        پیشنهاد برای شما
      </h2>
      <span class="text-xs text-on-surface-variant">بر اساس علاقه‌مندی‌ها و ذخیره‌های شما</span>
      <div class="space-y-5 mt-5">
        <RouterLink
          v-for="place in suggestions"
          :key="place.name"
          :to="`/p/${place.name}`"
          class="flex items-center gap-4"
        >
          <img :alt="place.name" class="w-16 h-16 rounded-2xl object-cover" :src="place.image">
          <div class="flex-1 min-w-0">
            <h4 class="text-label-md text-on-surface truncate">{{ place.name }}</h4>
            <p class="text-body-sm text-outline truncate">{{ place.area }}</p>
            <div class="flex items-center gap-1.5 mt-1 text-label-sm">
              <AppIcon name="star" :size="14" class="text-star-rating" />
              <span class="text-on-surface">{{ place.rating }}</span>
              <span class="text-outline">({{ place.count }} نظر)</span>
            </div>
          </div>
        </RouterLink>
      </div>
      <RouterLink
        to="/explore"
        class="block text-center w-full mt-2 text-primary font-label-sm text-label-sm font-bold py-2 hover:bg-surface-container-low rounded-lg transition-colors border border-outline-variant"
      >مشاهده بیشتر</RouterLink>
    </div>

    <FooterLinks />
  </div>
</template>
