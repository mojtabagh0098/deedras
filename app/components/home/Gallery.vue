<script setup lang="ts">
defineProps<{ images: string[]; alt: string }>()
const track = ref<HTMLElement>(), index = ref(0)
let x = 0, start = 0, drag = false
// لمس را مرورگر انجام می‌دهد؛ این فقط کشیدن با ماوس است
const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; drag = true; x = e.clientX; start = track.value!.scrollLeft; track.value!.setPointerCapture(e.pointerId); track.value!.style.scrollSnapType = 'none' }
const move = (e: PointerEvent) => { if (drag) track.value!.scrollLeft = start - (e.clientX - x) }
const up = (e: PointerEvent) => { if (!drag) return; drag = false; const dx = e.clientX - x; go(index.value + (Math.abs(dx) < 40 ? 0 : dx > 0 ? 1 : -1)); setTimeout(() => (track.value!.style.scrollSnapType = ''), 400) }
const go = (i: number) => { const el = track.value!, n = Math.max(0, Math.min(el.children.length - 1, i)); el.scrollTo({ left: -n * el.clientWidth, behavior: 'smooth' }) }
const onScroll = () => (index.value = Math.round(Math.abs(track.value!.scrollLeft) / track.value!.clientWidth))
</script>
<template>
  <div>
    <div ref="track" class="flex snap-x snap-mandatory overflow-x-auto rounded-xl [scrollbar-width:none]" :class="images.length > 1 && 'cursor-grab'" @scroll="onScroll" @pointerdown="down" @pointermove="move" @pointerup="up" @pointercancel="up">
      <img v-for="(src, i) in images" :key="src" :src="src" :alt="`${alt}، ${fa(i + 1)}`" draggable="false" class="aspect-[4/3] w-full shrink-0 snap-start object-cover select-none sm:aspect-video">
    </div>
    <div v-if="images.length > 1" class="flex justify-center"><button v-for="(src, i) in images" :key="src" type="button" :aria-label="`عکس ${fa(i + 1)}`" class="grid size-7 place-items-center" @click="go(i)"><span class="h-2 rounded-full transition-all" :class="i === index ? 'w-5 bg-primary' : 'w-2 bg-outline-variant'" /></button></div>
  </div>
</template>
