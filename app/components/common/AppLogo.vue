<script setup>
import { company } from '~/data/company'

defineProps({ light: { type: Boolean, default: true } })
</script>

<template>
  <NuxtLink to="/" class="group inline-flex items-center gap-2.5" :aria-label="`${company.name} home`">
    <span
      class="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg]"
    >
      <svg viewBox="0 0 24 24" class="size-5" fill="none" aria-hidden="true">
        <path d="M6.5 17.5v-11l11 11v-11" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
    <span :class="['font-display text-lg font-bold tracking-tight', light ? 'text-white' : 'text-slate-900']">
      {{ company.shortName }}<span class="text-brand-400">.</span>
    </span>
  </NuxtLink>
</template>
