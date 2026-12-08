<script setup>
import { ArrowRight, ArrowUpRight, Mail, Phone, X } from '@lucide/vue'
import { company } from '~/data/company'

const open = defineModel('open', { type: Boolean, default: false })
defineProps({
  items: { type: Array, required: true },
  isActive: { type: Function, required: true },
})

const closeButton = ref(null)
const close = () => {
  open.value = false
}
const onKeydown = (e) => {
  if (e.key === 'Escape') close()
}

watch(open, async (isOpen) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    closeButton.value?.focus()
  } else {
    window.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div v-if="open" id="mobile-navigation" class="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="drawer-backdrop absolute inset-0 bg-ink-950/70 backdrop-blur-sm" @click="close" />

        <div class="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-white/10 bg-ink-900 px-6 pt-5 pb-8">
          <div class="flex items-center justify-between">
            <AppLogo />
            <button
              ref="closeButton"
              type="button"
              class="grid size-10 place-items-center rounded-lg text-slate-200 ring-1 ring-white/15 transition hover:bg-white/10"
              aria-label="Close menu"
              @click="close"
            >
              <X class="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" class="mt-10 flex flex-col gap-1">
            <NuxtLink
              v-for="(item, i) in items"
              :key="item.to"
              :to="item.to"
              :style="{ '--i': i }"
              :aria-current="isActive(item.to) ? 'page' : undefined"
              :class="[
                'drawer-item group flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-xl font-semibold transition-colors',
                isActive(item.to) ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white',
              ]"
              @click="close"
            >
              {{ item.label }}
              <ArrowUpRight class="size-5 opacity-40 transition group-hover:opacity-100" aria-hidden="true" />
            </NuxtLink>
          </nav>

          <div class="mt-auto space-y-6">
            <BaseButton to="/contact" size="lg" block :trailing-icon="ArrowRight" @click="close">Let's Talk</BaseButton>
            <div class="space-y-3 text-sm text-slate-400">
              <a :href="`mailto:${company.email}`" class="flex items-center gap-3 hover:text-white">
                <Mail class="size-4 text-brand-400" aria-hidden="true" /> {{ company.email }}
              </a>
              <a :href="`tel:${company.phoneHref}`" class="flex items-center gap-3 hover:text-white">
                <Phone class="size-4 text-brand-400" aria-hidden="true" /> {{ company.phone }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}
.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-enter-active .drawer-item {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
  transition-delay: calc(80ms + var(--i) * 40ms);
}
.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
}
.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}
.drawer-enter-from .drawer-item {
  opacity: 0;
  transform: translateX(16px);
}
</style>
