<script setup lang="ts">
const reviewModalShow = ref(false)

const user = {
  name: 'کاربر دیدرس',
  handle: '@deedras',
  avatar: '/img/user.png'
}
</script>

<template>
    <main class="max-w-7xl mx-auto md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <SidebarNav :user="user" @openReview="reviewModalShow = true" />
        <NuxtPage />
    </main>
    <ReviewModal v-model="reviewModalShow" />
    <AppToast />
</template>
