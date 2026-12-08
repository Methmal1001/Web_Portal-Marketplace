<script setup>
import { ArrowRight, Check, Compass, Eye } from '@lucide/vue'
import { about, company } from '~/data/company'

useSeoMeta({
  title: 'About',
  description: `Learn about ${company.name}: our vision, mission, development philosophy, values and the way we build software.`,
  ogTitle: `About ${company.name}`,
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="About us"
      title="We turn business challenges into reliable software"
      description="A focused team of designers and engineers building digital products that businesses depend on every day."
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'About' }]"
    />

    <!-- Introduction -->
    <section class="section-y bg-white">
      <div class="container-page grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading :eyebrow="about.intro.eyebrow" :title="about.intro.title" align="left" />
          <p v-for="paragraph in about.intro.paragraphs" :key="paragraph" class="mt-5 leading-relaxed text-slate-600">{{ paragraph }}</p>
          <ul class="mt-8 space-y-3">
            <li v-for="item in about.intro.highlights" :key="item" class="flex items-start gap-3 font-medium text-slate-800">
              <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-600 text-white"><Check class="size-3" aria-hidden="true" /></span>
              {{ item }}
            </li>
          </ul>
        </div>
        <div v-reveal class="relative" aria-hidden="true">
          <div class="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-100 to-accent-400/20 blur-2xl" />
          <div class="overflow-hidden rounded-2xl shadow-lift ring-1 ring-slate-900/10">
            <img src="/images/projects/erp-management-system/thumbnail.svg" alt="" width="1600" height="1000" loading="lazy" class="w-full" />
          </div>
          <div class="absolute -bottom-8 -left-4 w-1/2 overflow-hidden rounded-xl shadow-lift ring-4 ring-white sm:-left-8">
            <img src="/images/projects/medicare-connect/thumbnail.svg" alt="" width="1600" height="1000" loading="lazy" class="w-full" />
          </div>
        </div>
      </div>
    </section>

    <!-- Vision & mission -->
    <section class="bg-slate-50 py-16 lg:py-20">
      <div class="container-page grid gap-6 md:grid-cols-2">
        <div v-for="(block, i) in [about.vision, about.mission]" :key="block.title" v-reveal="i * 100" class="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-soft">
          <span class="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-glow">
            <component :is="i === 0 ? Eye : Compass" class="size-5" aria-hidden="true" />
          </span>
          <h2 class="mt-6 text-2xl font-bold text-slate-900">{{ block.title }}</h2>
          <p class="mt-3 text-lg leading-relaxed text-slate-600">{{ block.text }}</p>
        </div>
      </div>
    </section>

    <!-- Philosophy -->
    <section class="section-y bg-white">
      <div class="container-page grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
        <SectionHeading eyebrow="Philosophy" :title="about.philosophy.title" :description="about.philosophy.text" align="left" />
        <div class="grid gap-5 sm:grid-cols-2">
          <div v-for="(principle, i) in about.philosophy.principles" :key="principle.title" v-reveal="(i % 2) * 80" class="rounded-2xl border border-slate-200/80 p-6">
            <span class="font-display text-sm font-bold text-brand-600">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3 class="mt-2 text-lg font-semibold text-slate-900">{{ principle.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ principle.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="section-y relative overflow-hidden bg-slate-50">
      <div class="bg-grid-light mask-fade-b absolute inset-0" aria-hidden="true" />
      <div class="container-page relative">
        <SectionHeading eyebrow="Core values" title="What guides our work" description="The principles behind every decision we make, from the first meeting to long-term support." />
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(value, i) in about.values" :key="value.title" v-reveal="(i % 3) * 80" class="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
            <span class="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <AppIcon :name="value.icon" class="size-5" />
            </span>
            <h3 class="mt-5 text-lg font-semibold text-slate-900">{{ value.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ value.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Expertise -->
    <section class="section-y bg-white">
      <div class="container-page">
        <SectionHeading eyebrow="Technical expertise" title="Full-stack capability under one roof" description="Our team covers the complete product lifecycle, so nothing gets lost between handovers." />
        <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="(area, i) in about.expertise" :key="area.title" v-reveal="i * 70" class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
            <span class="grid size-11 place-items-center rounded-xl bg-ink-900 text-brand-300"><AppIcon :name="area.icon" class="size-5" /></span>
            <h3 class="mt-5 text-base font-bold text-slate-900">{{ area.title }}</h3>
            <ul class="mt-4 space-y-2">
              <li v-for="item in area.items" :key="item" class="flex items-center gap-2 text-sm text-slate-600">
                <span class="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />{{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Approach -->
    <section class="section-y bg-slate-50">
      <div class="container-page">
        <SectionHeading eyebrow="Development approach" title="From discovery to long-term support" description="A transparent, step-by-step process that keeps you informed and in control." />
        <div class="mt-12"><ProcessSteps /></div>
      </div>
    </section>

    <!-- Why work with us -->
    <section class="bg-white py-16 lg:py-24">
      <div class="container-page">
        <div class="relative isolate overflow-hidden rounded-3xl bg-ink-950 px-6 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
          <div class="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-brand-600/35 blur-[110px]" aria-hidden="true" />
          <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading eyebrow="Why work with us" title="Why businesses choose to build with us" align="left" dark />
              <p class="mt-4 text-lg leading-relaxed text-slate-400">We bring the structure of an established agency with the flexibility and personal attention of a dedicated team.</p>
              <div class="mt-8 flex flex-wrap gap-3">
                <BaseButton to="/contact" size="lg" :trailing-icon="ArrowRight">Let's work together</BaseButton>
                <BaseButton to="/projects" size="lg" variant="outline-light">View our projects</BaseButton>
              </div>
            </div>
            <ul class="grid gap-3 sm:grid-cols-2">
              <li v-for="reason in about.reasons" :key="reason" class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-slate-300">
                <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/20 text-brand-300"><Check class="size-3" aria-hidden="true" /></span>
                {{ reason }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
