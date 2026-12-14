<script setup>
import ReviewCard from '~/components/reviews/review-card.vue';

const searchQuery = ref('')
const activeTab = ref('برای شما')

const tabs = ['برای شما', 'جدیدترین‌ها', 'پرطرفدار', 'اطراف من']

const topics = ['فضای کار', 'قهوه تخصصی', 'دنج', 'قرار کاری', 'فضای باز', 'وای‌فای']

function goSearch() {
    navigateTo({ path: '/explore', query: searchQuery.value ? { q: searchQuery.value } : {} })
}
</script>
<template>
    <div class="col-span-1 lg:col-span-6 flex flex-col py-6 bg-white">

        <section class="px-4">
            <h2 class="text-3xl font-black text-primary tracking-tight mb-6">
                دیدرس
            </h2>
            <p class="text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                تجربه‌های واقعی مردم از مکان‌های شهر
            </p>
        </section>
        
        <div class="sticky top-0 z-30 pt-2 pb-0 px-6 bg-surface-container-lowest/95 backdrop-blur-md border-b border-outline-variant/50 shadow-sm"
            id="sticky-header">
                <!-- Search Bar -->
                <SearchBar v-model="searchQuery" class="mx-4" @submit="goSearch" />
            <!-- Feed Filter Tabs -->
            <div class="flex mt-4 w-full">
                <button
                    v-for="tab in tabs"
                    :key="tab"
                    type="button"
                    class="flex-1 p-3 text-[14px] transition-colors hover:bg-surface-container-low/50 rounded-t-sm border-b-4"
                    :class="activeTab === tab
                        ? 'font-bold text-primary-container border-primary-container'
                        : 'font-medium text-on-surface-variant hover:text-on-surface border-transparent'"
                    @click="activeTab = tab"
                >{{ tab }}</button>
            </div>
        </div>

        <section id="section-featured-businesses" class="max-w-2xl mx-auto pb-14 section-clickable">
            <div class="flex flex-col gap-6">
                <!-- Card 1: Restaurant -->
                <!-- <ReviewCard v-for="(item, index) in source" :key="index" :review="item" /> -->
                <ReviewCard :experience="{
                    id: 'exp-123',
                    user: {
                        name: 'سارا احمدی',
                        avatar: '/img/avatar/ionibowcher.png',
                        verified: true
                    },
                    rating: 4.5,
                    timeAgo: '۲ ساعت پیش',
                    text: 'امروز برای صبحانه رفتم کافه ونوس. فضای داخلی فوق‌العاده دنج بود و برخورد پرسنل هم خیلی محترمانه. پنکیک‌هاشون رو حتما پیشنهاد می‌کنم! 🥞☕️',
                    image: '/img/biz/review-image.png',
                    business: {
                        id: 'cafe-venus',
                        name: 'کافه رستوران ونوس',
                        logo: '/img/biz/4.webp',
                        rating: 4.8,
                        category: 'کافه و رستوران',
                        location: 'ولیعصر'
                    },
                    stats: {
                        useful: 243,
                        comments: 3,
                        reposts: 1
                    }
                }" />
                <!-- Card 4 (Partial - Visual Hint) -->
                <article aria-hidden="true"
                    class="w-54 bg-white rounded-2xl shadow-md border border-gray-100 opacity-60 pointer-events-none hidden md:block">
                    <div class="p-5 flex justify-between items-start">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 rounded-full bg-gray-200"></div>
                            <div class="space-y-2">
                                <div class="h-4 w-32 bg-gray-200 rounded"></div>
                                <div class="h-3 w-20 bg-gray-100 rounded"></div>
                            </div>
                        </div>
                        <div class="h-6 w-20 bg-gray-100 rounded-lg"></div>
                    </div>
                    <!-- Fade out effect -->
                    <div class="h-32 bg-gradient-to-b from-white to-transparent"></div>
                </article>
            </div>
        </section>
    </div>
    <div class="col-span-1 lg:col-span-4 flex flex-col gap-6 py-6 sticky top-0">
            <div class="bg-surface-container-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4">
                <h3
                    class="text-title-lg font-title-lg text-on-surface font-semibold text-[20px] flex items-center gap-2">
                    <span class="material-symbols-outlined fill-tertiary-container" data-icon="trending_up">
                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px">
                            <path
                                d="m136-240-56-56 296-298 160 160 208-206H640v-80h240v240h-80v-104L536-320 376-480 136-240Z" />
                        </svg>
                    </span> ترندهای این هفته
                </h3>
                <ul class="flex flex-col">
                    <li
                        @click="navigateTo('/p/museum')"
                        class="py-3 border-b border-outline-variant last:border-0 last:pb-0 first:pt-0 flex gap-3 group cursor-pointer">
                        <div class="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <img alt="موزه هنرهای معاصر"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                data-alt="A modern minimalist museum interior showcasing contemporary art, bright white walls, soft lighting, professional architecture."
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5jxJusHCP2LJwnCKljgzdxlFFyoDsoc4nUmUxJxbd7G_F4pILtKp4ZVMynvgiaARV7BJGpigwuKpaiHALZSh7brobQXAVUxWVWoUZnVk7Loxj1RVVkmUvg4Sr_4sQMJ1UvD9NgDGNVv-birFkVmMnL7vwBpD3x7_1k2RvNkZuYF4kd11hy5NyWPpw4yRFvIRDbFG1LvHPxU7KHxDImqnxhcRfvZBWwGtEd916mLJOkFwChIQ7Hi5Q4YrD5a4LRPm3Ta406hNPfhI">
                        </div>
                        <div class="flex flex-col justify-center min-w-0">
                            <h4
                                class="font-label-sm text-label-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                                موزه هنرهای معاصر</h4>
                            <p class="text-[12px] text-on-surface-variant truncate mt-1">نمایشگاه جدید هنر مدرن</p>
                            <div class="flex items-center gap-1 mt-1 text-[11px] text-on-surface-variant">
                                <span class="material-symbols-outlined text-[12px] text-tertiary-container"
                                    data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span> ۴.۸ (۲۴۵
                                نظر)
                            </div>
                        </div>
                    </li>
                    <li
                        @click="navigateTo('/p/bookland')"
                        class="py-3 border-b border-outline-variant last:border-0 last:pb-0 flex gap-3 group cursor-pointer">
                        <div
                            class="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-variant flex items-center justify-center">
                            <img alt="بوک‌لند"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                data-alt="A sleek minimalist bookstore interior with tall wooden shelves, bright lighting, quiet and professional reading environment."
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqD9h1CvINXCQToiZSjV9aO1DRLi0PzPgVK10kBM2DoLtTgDNa1y8xpQ2YFQRDW6OS5d9VX0JhdIuejFiky8NE0qu_TUthn-4NcaUpB40p_GeUqbXdZk3OviqIz_HfuXRqDqzjdNKChNdvlwK6kQuYe2TwY3fIGsvQyVfA6hj8d5LH-yJCLtM43btcI_7bI6nNWy6vN1dZsa74w81SdTzcSEKjJpH8Ys2TXPpU1saPcQ0kifZ8Tx6oT9u42T0xWFbLljW6YqsV71M">
                        </div>
                        <div class="flex flex-col justify-center min-w-0">
                            <h4
                                class="font-label-sm text-label-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                                کتابفروشی بوک‌لند</h4>
                            <p class="text-[12px] text-on-surface-variant truncate mt-1">پالادیوم</p>
                            <div class="flex items-center gap-1 mt-1 text-[11px] text-on-surface-variant">
                                <span class="material-symbols-outlined text-[12px] text-tertiary-container"
                                    data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span> ۴.۶ (۱۲۰
                                نظر)
                            </div>
                        </div>
                    </li>
                    <li
                        @click="navigateTo('/p/sport')"
                        class="py-3 border-b border-outline-variant last:border-0 last:pb-0 flex gap-3 group cursor-pointer">
                        <div
                            class="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-variant flex items-center justify-center">
                            <img alt="مجموعه ورزشی"
                                class="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                data-alt="A bright modern sports complex with minimal design lines, clean facilities, high-end athletic aesthetic."
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEPyQfwpL6fvCwsFpSanOFVWjhIUfWdMMdXMA_C1rs_ugjLi8b2UP6Ca2L9R9Bm1P_CiZaj7uTikvEkQyW0lpMQbcWurZsKBVkMbnYr6yXp0TN43mqhaSLOXuz_ZtjhB29k9Sr_KmIhAQAqXIwWyzh5zswzhXCqhudRTqi4l16qBHDKAJpA-hRCX0mO3VMPAsJPI2oweDsJ-BFKv0Cs9HErJeJG2gnQCQl0oHCCMZkomL4ba-lqheGi2ON06eTEPQW2DI0WA7TQIQ">
                        </div>
                        <div class="flex flex-col justify-center min-w-0">
                            <h4
                                class="font-label-sm text-label-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                                مجموعه ورزشی انقلاب</h4>
                            <p class="text-[12px] text-on-surface-variant truncate mt-1">جاده تندرستی</p>
                            <div class="flex items-center gap-1 mt-1 text-[11px] text-on-surface-variant">
                                <span class="material-symbols-outlined text-[12px] text-tertiary-container"
                                    data-icon="star" style="font-variation-settings: 'FILL' 1;">star</span> ۴.۷ (۳۸۰
                                نظر)
                            </div>
                        </div>
                    </li>
                </ul>
                <RouterLink
                    to="/explore"
                    class="w-full mt-2 text-center text-primary font-label-sm text-label-sm font-bold py-2 hover:bg-surface-container-low rounded-lg transition-colors border border-outline-variant">مشاهده
                    برترین‌ها</RouterLink>
            </div>
            <div class="flex flex-wrap gap-2">
                <h3
                    class="w-full text-title-lg font-title-lg text-on-surface font-semibold text-[20px] mb-2 flex items-center gap-2">
                    موضوعات محبوب
                </h3>
                <RouterLink
                    v-for="topic in topics"
                    :key="topic"
                    :to="{ path: '/explore', query: { topic } }"
                    class="px-3 py-1.5 bg-surface-container-low rounded-full text-[13px] font-medium text-on-surface-variant hover:bg-primary hover:text-white transition-colors">{{ topic }}</RouterLink>
            </div>
            <FooterLinks />
    </div>
</template>
<style>
.review-box-gradient {
    background: linear-gradient(to bottom, #f9fafb, #ffffff);
}
</style>
