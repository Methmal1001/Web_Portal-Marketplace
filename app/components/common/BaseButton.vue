<script setup>
/**
 * Reusable button. Renders a <NuxtLink> when `to` or `href` is given, otherwise a <button>.
 * Variants: primary | secondary | light | dark | outline-light | ghost
 */
const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  type: { type: String, default: 'button' },
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  icon: { type: [Object, Function], default: null },
  trailingIcon: { type: [Object, Function], default: null },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false },
  newTab: { type: Boolean, default: false },
})

const variants = {
  primary: 'bg-brand-600 text-white shadow-glow hover:bg-brand-500 active:bg-brand-700',
  secondary: 'bg-white text-slate-900 ring-1 ring-slate-200 shadow-soft hover:bg-slate-50 hover:ring-slate-300',
  light: 'bg-white text-ink-900 hover:bg-brand-50',
  dark: 'bg-ink-900 text-white hover:bg-ink-700',
  'outline-light': 'text-white ring-1 ring-inset ring-white/20 hover:bg-white/10 hover:ring-white/35',
  ghost: 'text-brand-600 hover:bg-brand-50 hover:text-brand-700',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-12 px-6 text-[0.95rem] gap-2',
}

const classes = computed(() => [
  'group/btn relative inline-flex select-none items-center justify-center whitespace-nowrap rounded-lg font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-60',
  variants[props.variant] ?? variants.primary,
  sizes[props.size] ?? sizes.md,
  props.block && 'w-full',
])

const isLink = computed(() => Boolean(props.to || props.href))
</script>

<template>
  <NuxtLink
    v-if="isLink"
    :to="to || href"
    :external="Boolean(href)"
    :target="newTab ? '_blank' : undefined"
    :rel="newTab ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <component :is="icon" v-if="icon" class="size-4 shrink-0" aria-hidden="true" />
    <slot />
    <component
      :is="trailingIcon"
      v-if="trailingIcon"
      class="size-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5"
      aria-hidden="true"
    />
  </NuxtLink>
  <button v-else :type="type" :disabled="disabled || loading" :class="classes" :aria-busy="loading || undefined">
    <svg v-if="loading" class="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity=".25" stroke-width="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
    </svg>
    <component :is="icon" v-else-if="icon" class="size-4 shrink-0" aria-hidden="true" />
    <slot />
    <component
      :is="trailingIcon"
      v-if="trailingIcon && !loading"
      class="size-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5"
      aria-hidden="true"
    />
  </button>
</template>
