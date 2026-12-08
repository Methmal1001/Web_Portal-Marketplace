<script setup>
import { ChevronLeft, ChevronRight, Maximize2, X } from '@lucide/vue'

const props = defineProps({
  images: { type: Array, required: true }, // [{ src, caption }]
  title: { type: String, default: '' },
})

const activeIndex = ref(null)
const isOpen = computed(() => activeIndex.value !== null)
const active = computed(() => (isOpen.value ? props.images[activeIndex.value] : null))

const open = (i) => {
  activeIndex.value = i
}
const close = () => {
  activeIndex.value = null
}
const step = (dir) => {
  activeIndex.value = (activeIndex.value + dir + props.images.length) % props.images.length
}

const onKeydown = (e) => {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

watch(isOpen, (value) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = value ? 'hidden' : ''
  value ? window.addEventListener('keydown', onKeydown) : window.removeEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <figure v-for="(image, i) in images" :key="image.src" v-reveal="i * 80">
        <button
          type="button"
          class="group relative block w-full overflow-hidden rounded-xl ring-1 ring-slate-200 transition hover:ring-slate-300 hover:shadow-lift"
          :aria-label="`Open screenshot: ${image.caption}`"
          @click="open(i)"
        >
          <div class="aspect-[16/10]">
            <ProjectImage :src="image.src" :alt="`${title} – ${image.caption}`" img-class="transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <span class="absolute inset-0 grid place-items-center bg-ink-950/0 transition group-hover:bg-ink-950/30">
            <span class="grid size-11 scale-90 place-items-center rounded-full bg-white text-slate-900 opacity-0 shadow-lg transition group-hover:scale-100 group-hover:opacity-100">
              <Maximize2 class="size-4" aria-hidden="true" />
            </span>
          </span>
        </button>
        <figcaption class="mt-3 text-sm font-medium text-slate-700">{{ image.caption }}</figcaption>
      </figure>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200"
        enter-from-class="opacity-0"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          class="fixed inset-0 z-[80] flex flex-col bg-ink-950/95 backdrop-blur"
          role="dialog"
          aria-modal="true"
          :aria-label="`${title} screenshots`"
          @click.self="close"
        >
          <div class="flex items-center justify-between px-4 py-4 text-sm text-slate-300 sm:px-6">
            <span>{{ activeIndex + 1 }} / {{ images.length }}</span>
            <button type="button" class="grid size-10 place-items-center rounded-lg ring-1 ring-white/15 hover:bg-white/10" aria-label="Close gallery" @click="close">
              <X class="size-5" aria-hidden="true" />
            </button>
          </div>
          <div class="relative flex flex-1 items-center justify-center px-4 sm:px-20" @click.self="close">
            <button
              type="button"
              class="absolute left-2 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20 sm:left-6"
              aria-label="Previous screenshot"
              @click="step(-1)"
            >
              <ChevronLeft class="size-5" aria-hidden="true" />
            </button>
            <img :key="active.src" :src="active.src" :alt="`${title} – ${active.caption}`" class="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl" />
            <button
              type="button"
              class="absolute right-2 z-10 grid size-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/15 hover:bg-white/20 sm:right-6"
              aria-label="Next screenshot"
              @click="step(1)"
            >
              <ChevronRight class="size-5" aria-hidden="true" />
            </button>
          </div>
          <p class="px-6 py-5 text-center text-sm font-medium text-slate-300">{{ active.caption }}</p>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
