<script setup>
import { ArrowRight } from '@lucide/vue'
import { whyChooseUs } from '~/data/company'
</script>

<template>
  <section class="section-y relative isolate overflow-hidden bg-ink-950">
    <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
    <div class="absolute top-1/2 -left-40 -z-10 size-[32rem] -translate-y-1/2 rounded-full bg-brand-600/20 blur-[130px]" aria-hidden="true" />
    <div class="container-page grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
      <div class="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          eyebrow="Why choose us"
          title="A partner focused on outcomes, not just code"
          description="We combine engineering discipline with a genuine understanding of business operations, so the software we deliver keeps creating value long after launch."
          align="left"
          dark
        />
        <div class="mt-8 flex flex-wrap gap-3">
          <BaseButton to="/about" variant="light" :trailing-icon="ArrowRight">About our approach</BaseButton>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div
          v-for="(item, i) in whyChooseUs"
          :key="item.title"
          v-reveal="(i % 2) * 90"
          class="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-brand-400/30 hover:bg-white/[0.06]"
        >
          <span class="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/20 text-brand-300 ring-1 ring-white/10">
            <AppIcon :name="item.icon" class="size-5" />
          </span>
          <h3 class="mt-5 text-lg font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-400">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
