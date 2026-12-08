<script setup>
import { ArrowRight, Calendar, Clock, Layers, MonitorSmartphone, CirclePlay } from '@lucide/vue'

const props = defineProps({ project: { type: Object, required: true } })

const hasDemo = computed(() => /^https?:\/\//.test(props.project.demoUrl ?? ''))
const demoLink = computed(() =>
  hasDemo.value ? { href: props.project.demoUrl, newTab: true } : { to: { path: '/contact', query: { project: props.project.slug, inquiry: 'demo' } } },
)
const similarLink = computed(() => ({ path: '/contact', query: { project: props.project.slug } }))

const meta = computed(() => [
  { icon: Layers, label: 'Industry', value: props.project.industry },
  { icon: MonitorSmartphone, label: 'Platforms', value: props.project.platforms.join(' · ') },
  { icon: Calendar, label: 'Year', value: String(props.project.year) },
  { icon: Clock, label: 'Timeline', value: props.project.duration },
])
</script>

<template>
  <section class="relative isolate overflow-hidden bg-ink-950 pt-32 pb-14 sm:pt-36">
    <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
    <div
      class="absolute -top-40 right-[-5%] -z-10 size-[34rem] rounded-full opacity-40 blur-[120px]"
      :style="{ backgroundColor: project.accent }"
      aria-hidden="true"
    />
    <div class="container-page">
      <nav aria-label="Breadcrumb" class="mb-8">
        <ol class="flex flex-wrap items-center gap-2 text-sm text-slate-400">
          <li><NuxtLink to="/" class="hover:text-white">Home</NuxtLink></li>
          <li aria-hidden="true" class="text-slate-600">/</li>
          <li><NuxtLink to="/projects" class="hover:text-white">Projects</NuxtLink></li>
          <li aria-hidden="true" class="text-slate-600">/</li>
          <li class="text-slate-200" aria-current="page">{{ project.name }}</li>
        </ol>
      </nav>

      <div class="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <NuxtLink
              :to="{ path: '/projects', query: { category: project.category } }"
              class="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-brand-200 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              {{ project.category }}
            </NuxtLink>
            <StatusBadge :status="project.status" />
          </div>
          <h1 class="mt-5 text-4xl leading-[1.08] font-extrabold text-white sm:text-5xl lg:text-6xl">{{ project.name }}</h1>
          <p class="mt-3 text-xl font-medium text-slate-300">{{ project.tagline }}</p>
          <p class="mt-5 max-w-2xl leading-relaxed text-slate-400">{{ project.shortDescription }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <BaseButton v-bind="demoLink" size="lg" :icon="CirclePlay">Live Demo</BaseButton>
            <BaseButton :to="similarLink" variant="outline-light" size="lg" :trailing-icon="ArrowRight">Request Similar Solution</BaseButton>
          </div>
          <p v-if="!hasDemo" class="mt-3 text-xs text-slate-500">Live demo available on request. We'll arrange a guided walkthrough.</p>
        </div>

        <dl class="grid grid-cols-2 gap-3">
          <div v-for="item in meta" :key="item.label" class="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <dt class="flex items-center gap-2 text-xs font-medium text-slate-400">
              <component :is="item.icon" class="size-3.5 text-brand-400" aria-hidden="true" />
              {{ item.label }}
            </dt>
            <dd class="mt-1.5 text-sm font-semibold text-white">{{ item.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>

  <div class="bg-gradient-to-b from-ink-950 from-50% to-white to-50%">
    <div class="container-page">
      <div class="overflow-hidden rounded-2xl shadow-lift ring-1 ring-slate-900/10 sm:rounded-3xl">
        <div class="aspect-[16/10]">
          <ProjectImage :src="project.thumbnail" :alt="`${project.name} main interface`" eager />
        </div>
      </div>
    </div>
  </div>
</template>
