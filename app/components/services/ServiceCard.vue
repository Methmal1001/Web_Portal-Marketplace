<script setup>
import { ArrowRight } from '@lucide/vue'

defineProps({ service: { type: Object, required: true } })
</script>

<template>
  <article
    class="group relative flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
  >
    <span class="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
      <AppIcon :name="service.icon" class="size-5" />
    </span>
    <h3 class="mt-5 text-base font-bold text-slate-900">
      <NuxtLink :to="`/services#${service.slug}`" class="after:absolute after:inset-0 after:content-['']">{{ service.title }}</NuxtLink>
    </h3>
    <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ service.shortDescription }}</p>
    <span class="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-600">
      Learn more <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </span>
  </article>
</template>
