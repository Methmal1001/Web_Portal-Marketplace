<script setup>
import { ArrowRight, Check, Sparkles } from '@lucide/vue'

defineProps({
  service: { type: Object, required: true },
  index: { type: Number, default: 0 },
})
</script>

<template>
  <article :id="service.slug" class="scroll-mt-36 grid gap-8 py-14 first:pt-0 last:pb-0 lg:grid-cols-2 lg:gap-14 lg:py-20">
    <div :class="['flex flex-col justify-center', index % 2 ? 'lg:order-2' : '']">
      <div class="flex items-center gap-4">
        <span class="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-glow">
          <AppIcon :name="service.icon" class="size-6" />
        </span>
        <span class="font-display text-sm font-semibold text-slate-400">{{ String(index + 1).padStart(2, '0') }}</span>
      </div>
      <h2 class="mt-6 text-3xl font-bold text-slate-900">{{ service.title }}</h2>
      <p class="mt-4 text-lg leading-relaxed text-slate-600">{{ service.description }}</p>

      <h3 class="mt-8 text-sm font-semibold tracking-wide text-slate-900 uppercase">Benefits</h3>
      <ul class="mt-4 space-y-3">
        <li v-for="benefit in service.benefits" :key="benefit" class="flex items-start gap-3 text-slate-700">
          <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-600/15">
            <Check class="size-3" aria-hidden="true" />
          </span>
          {{ benefit }}
        </li>
      </ul>
      <div class="mt-8">
        <BaseButton :to="{ path: '/contact', query: { service: service.slug } }" :trailing-icon="ArrowRight">Discuss this service</BaseButton>
      </div>
    </div>

    <div v-reveal class="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 sm:p-8">
      <h3 class="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-900 uppercase">
        <Sparkles class="size-4 text-brand-500" aria-hidden="true" /> Main capabilities
      </h3>
      <ul class="mt-5 grid gap-3 sm:grid-cols-2">
        <li
          v-for="capability in service.capabilities"
          :key="capability"
          class="rounded-xl border border-slate-200/80 bg-white p-4 text-sm font-medium text-slate-800 shadow-soft"
        >
          {{ capability }}
        </li>
      </ul>
      <h3 class="mt-8 text-sm font-semibold tracking-wide text-slate-900 uppercase">Technologies</h3>
      <div class="mt-4 flex flex-wrap gap-2">
        <TechBadge v-for="tech in service.technologies" :key="tech" :name="tech" size="md" />
      </div>
    </div>
  </article>
</template>
