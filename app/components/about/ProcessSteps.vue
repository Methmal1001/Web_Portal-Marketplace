<script setup>
import { about } from '~/data/company'

defineProps({ dark: { type: Boolean, default: false } })
</script>

<template>
  <ol class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <li
      v-for="(step, i) in about.approach"
      :key="step.step"
      v-reveal="(i % 3) * 80"
      :class="[
        'relative overflow-hidden rounded-2xl border p-6 transition-colors duration-300',
        dark ? 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]' : 'border-slate-200/80 bg-white shadow-soft hover:border-brand-200',
      ]"
    >
      <span :class="['absolute -top-3 right-4 font-display text-7xl font-extrabold', dark ? 'text-white/[0.04]' : 'text-slate-100']" aria-hidden="true">
        {{ step.step }}
      </span>
      <span :class="['relative grid size-11 place-items-center rounded-xl', dark ? 'bg-brand-500/15 text-brand-300' : 'bg-brand-50 text-brand-600']">
        <AppIcon :name="step.icon" class="size-5" />
      </span>
      <h3 :class="['relative mt-5 text-lg font-semibold', dark ? 'text-white' : 'text-slate-900']">
        <span class="sr-only">Step {{ step.step }}: </span>{{ step.title }}
      </h3>
      <p :class="['relative mt-2 text-sm leading-relaxed', dark ? 'text-slate-400' : 'text-slate-600']">{{ step.text }}</p>
    </li>
  </ol>
</template>
