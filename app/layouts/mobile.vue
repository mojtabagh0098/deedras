<script setup lang="ts">
const reviewModalShow = ref(false)
</script>

<template>
    <div class="bg-surface text-on-surface mobile">
        <NuxtPage />
        <BottomNav @openReview="reviewModalShow = true" />
        <ReviewModal v-model="reviewModalShow" />
        <AppToast />
    </div>
</template>
