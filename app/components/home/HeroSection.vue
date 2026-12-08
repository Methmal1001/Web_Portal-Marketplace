<script setup>
import { ArrowRight, Check, MessageSquare, Rocket, TrendingUp } from '@lucide/vue'
import { projects } from '~/data/projects'

// Highlight the newest project in the announcement pill.
const latest = [...projects].sort((a, b) => b.completedAt.localeCompare(a.completedAt))[0]
const capabilities = ['Web & mobile applications', 'Enterprise & management systems', 'AI-powered solutions']
const industries = ['Retail & E-commerce', 'Finance', 'Healthcare', 'Education', 'Logistics', 'Events & Hospitality']
</script>

<template>
  <section class="relative isolate overflow-hidden bg-ink-950 pt-32 pb-16 sm:pt-40 lg:pb-24">
    <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
    <div class="animate-pulse-soft absolute -top-48 left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[140px]" aria-hidden="true" />
    <div class="absolute right-[-12%] bottom-[-20%] -z-10 size-[30rem] rounded-full bg-accent-500/15 blur-[130px]" aria-hidden="true" />

    <div class="container-page grid items-center gap-14 lg:grid-cols-[1fr_1.12fr] lg:gap-12">
      <div class="max-w-2xl">
        <NuxtLink
          :to="`/projects/${latest.slug}`"
          class="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pr-3 pl-1 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10"
        >
          <span class="rounded-full bg-brand-500 px-2 py-0.5 font-semibold text-white">Latest</span>
          <span class="truncate">{{ latest.name }}</span>
          <ArrowRight class="size-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
        </NuxtLink>

        <h1 class="mt-6 text-[2.6rem] leading-[1.06] font-extrabold text-white sm:text-6xl lg:text-[4.1rem]">
          We build digital products that
          <span class="text-gradient">move businesses forward</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
          From e-commerce platforms and enterprise systems to mobile and AI-powered apps, we design and develop software that solves real
          business problems and is a pleasure to use.
        </p>

        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <BaseButton to="/projects" size="lg" :trailing-icon="ArrowRight">Explore Our Projects</BaseButton>
          <BaseButton to="/contact" size="lg" variant="outline-light" :icon="MessageSquare">Let's Discuss Your Project</BaseButton>
        </div>

        <ul class="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          <li v-for="item in capabilities" :key="item" class="flex items-center gap-2">
            <span class="grid size-5 place-items-center rounded-full bg-brand-500/15 text-brand-300"><Check class="size-3" aria-hidden="true" /></span>
            {{ item }}
          </li>
        </ul>
      </div>

      <!-- Visual composition -->
      <div class="relative mx-auto w-full max-w-2xl lg:max-w-none" aria-hidden="true">
        <div class="absolute inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-600/40 to-accent-500/30 blur-3xl" />
        <div class="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10" style="aspect-ratio: 1380 / 880">
          <img
            src="/images/projects/hr-management-system/thumbnail.svg"
            alt=""
            width="1600"
            height="1000"
            fetchpriority="high"
            class="absolute max-w-none"
            style="width: 115.94%; left: -7.97%; top: -9.09%"
          />
        </div>

        <div class="animate-float absolute -top-6 -right-3 hidden w-52 rounded-xl border border-white/10 bg-ink-800/90 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-right-6">
          <div class="flex items-center justify-between text-xs text-slate-400">
            <span>Active users</span>
            <span class="inline-flex items-center gap-1 font-semibold text-emerald-400"><TrendingUp class="size-3" />Growing</span>
          </div>
          <svg viewBox="0 0 160 48" class="mt-3 h-12 w-full">
            <defs>
              <linearGradient id="heroSpark" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stop-color="#818cf8" stop-opacity=".45" />
                <stop offset="1" stop-color="#818cf8" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 40 C20 36 28 30 44 31 S70 18 88 22 S118 8 134 10 S152 4 160 3 V48 H0Z" fill="url(#heroSpark)" />
            <path d="M0 40 C20 36 28 30 44 31 S70 18 88 22 S118 8 134 10 S152 4 160 3" fill="none" stroke="#818cf8" stroke-width="2.5" stroke-linecap="round" />
          </svg>
        </div>

        <div class="animate-float-slow absolute -bottom-6 -left-3 hidden w-60 rounded-xl border border-white/10 bg-ink-800/90 p-4 shadow-2xl backdrop-blur-xl sm:block lg:-left-10">
          <div class="flex items-center gap-3">
            <span class="grid size-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400"><Rocket class="size-4" /></span>
            <div>
              <p class="text-sm font-semibold text-white">Deployed to production</p>
              <p class="text-xs text-slate-400">Release v2.4 · all checks passed</p>
            </div>
          </div>
          <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div class="h-full w-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" /></div>
        </div>

        <div class="animate-float absolute right-6 -bottom-10 hidden rounded-xl border border-white/10 bg-ink-900/95 px-4 py-3 font-mono text-[11px] leading-5 shadow-2xl backdrop-blur-xl md:block" style="animation-delay: -3s">
          <p><span class="text-accent-400">const</span> <span class="text-sky-300">app</span> <span class="text-slate-500">=</span> <span class="text-amber-300">build</span><span class="text-slate-400">({</span></p>
          <p class="pl-4"><span class="text-slate-300">scalable</span><span class="text-slate-500">:</span> <span class="text-emerald-300">true</span><span class="text-slate-500">,</span></p>
          <p class="pl-4"><span class="text-slate-300">secure</span><span class="text-slate-500">:</span> <span class="text-emerald-300">true</span></p>
          <p><span class="text-slate-400">})</span></p>
        </div>
      </div>
    </div>

    <div class="container-page mt-20 lg:mt-24">
      <div class="flex flex-col items-center gap-5 border-t border-white/10 pt-8 lg:flex-row lg:justify-between">
        <p class="text-sm font-medium text-slate-500">Building solutions for</p>
        <ul class="flex flex-wrap justify-center gap-x-8 gap-y-3">
          <li v-for="industry in industries" :key="industry" class="font-display text-sm font-semibold text-slate-300">{{ industry }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
