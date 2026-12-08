<script setup>
import { ArrowRight, Mail } from '@lucide/vue'
import { company } from '~/data/company'

defineProps({
  title: { type: String, default: 'Have a software idea or a process to improve?' },
  description: {
    type: String,
    default: "Tell us about your requirements. We'll help you shape the right solution, estimate the effort and plan the next steps, with no obligation.",
  },
})
</script>

<template>
  <section class="bg-white py-16 lg:py-24">
    <div class="container-page">
      <div v-reveal class="relative isolate overflow-hidden rounded-3xl bg-ink-950 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
        <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
        <div class="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-brand-600/40 blur-[110px]" aria-hidden="true" />
        <div class="absolute -bottom-32 -left-20 -z-10 size-80 rounded-full bg-accent-500/25 blur-[110px]" aria-hidden="true" />

        <div class="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 class="text-3xl leading-tight font-bold text-white sm:text-4xl">{{ title }}</h2>
            <p class="mt-4 max-w-xl text-lg leading-relaxed text-slate-400">{{ description }}</p>
          </div>
          <div class="flex flex-col gap-4 lg:items-end">
            <div class="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <BaseButton to="/contact" size="lg" :trailing-icon="ArrowRight">Start a conversation</BaseButton>
              <BaseButton to="/projects" size="lg" variant="outline-light">See our work</BaseButton>
            </div>
            <a :href="`mailto:${company.email}`" class="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
              <Mail class="size-4 text-brand-400" aria-hidden="true" /> {{ company.email }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
