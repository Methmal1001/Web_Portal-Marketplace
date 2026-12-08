<script setup>
import { ArrowRight, Menu } from '@lucide/vue'
import { navigation } from '~/data/company'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)

const isActive = (to) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <header
    :class="[
      'fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-300',
      scrolled ? 'border-b border-white/10 bg-ink-950/80 py-3 backdrop-blur-xl' : 'border-b border-transparent py-5',
    ]"
  >
    <div class="container-page flex items-center justify-between gap-6">
      <AppLogo />

      <nav aria-label="Main" class="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          :class="[
            'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
            isActive(item.to) ? 'bg-white/10 text-white' : 'text-slate-300 hover:text-white',
          ]"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <BaseButton to="/contact" size="sm" :trailing-icon="ArrowRight" class="hidden sm:inline-flex">Let's Talk</BaseButton>
        <button
          type="button"
          class="grid size-10 place-items-center rounded-lg text-slate-200 ring-1 ring-white/15 transition hover:bg-white/10 lg:hidden"
          aria-label="Open menu"
          aria-controls="mobile-navigation"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = true"
        >
          <Menu class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>

  <MobileNavigation v-model:open="mobileOpen" :items="navigation" :is-active="isActive" />
</template>
