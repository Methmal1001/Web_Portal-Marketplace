<script setup>
import { showDisclaimer, statistics } from '~/data/statistics'

// Server renders the final values; on the client, numbers count up when scrolled into view.
const display = ref(statistics.map((s) => s.value))
const root = ref(null)

const animate = () => {
  const start = performance.now()
  const duration = 1400
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    display.value = statistics.map((s) => Math.round(s.value * eased))
    if (progress < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

onMounted(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (root.value.getBoundingClientRect().top < window.innerHeight) return
  display.value = statistics.map(() => 0)
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        animate()
        io.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  io.observe(root.value)
})
</script>

<template>
  <section ref="root" class="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-accent-500 py-16 lg:py-20">
    <div class="bg-grid-dark absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
    <div class="container-page">
      <dl class="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        <div v-for="(stat, i) in statistics" :key="stat.label" class="flex flex-col text-center lg:border-l lg:border-white/15 lg:first:border-l-0">
          <dt class="order-2 mt-2 text-sm font-semibold text-white sm:text-base">{{ stat.label }}</dt>
          <dd class="order-1 font-display text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">{{ display[i] }}{{ stat.suffix }}</dd>
          <dd class="order-3 mx-auto mt-1 max-w-[14rem] text-xs leading-relaxed text-brand-100/80 sm:text-sm">{{ stat.description }}</dd>
        </div>
      </dl>
      <p v-if="showDisclaimer" class="mt-10 text-center text-xs text-brand-100/70">Illustrative figures shown for demonstration purposes.</p>
    </div>
  </section>
</template>
