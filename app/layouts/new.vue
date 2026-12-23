<script setup lang="ts">
const reviewModalShow = ref(false)
const route = useRoute()
const isHome = computed(() => route.path === '/')

const user = {
  name: 'کاربر دیدرس',
  handle: '@deedras',
  avatar: '/img/user.png'
}
</script>

<template>
    <main :class="['max-w-7xl mx-auto md:px-margin-desktop gap-6 items-start', isHome ? 'md:flex md:[&>nav]:w-24 lg:[&>nav]:w-44' : 'grid grid-cols-1 lg:grid-cols-12']">
        <SidebarNav :user="user" @openReview="reviewModalShow = true" />
        <NuxtPage />
    </main>
    <div v-if="isHome" class="md:hidden"><BottomNav @openReview="reviewModalShow = true" /></div>
    <ReviewModal v-model="reviewModalShow" />
    <AppToast />
</template>
