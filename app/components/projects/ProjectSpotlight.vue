<script setup>
import { ArrowRight, Check, Star } from '@lucide/vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="group relative isolate overflow-hidden rounded-3xl bg-ink-900 ring-1 ring-white/10">
    <div class="absolute -top-32 -right-24 -z-10 size-96 rounded-full bg-brand-600/30 blur-[100px]" aria-hidden="true" />
    <div class="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:p-12">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/20">
            <Star class="size-3.5 fill-amber-300" aria-hidden="true" /> Featured project
          </span>
          <StatusBadge :status="project.status" />
        </div>
        <p class="mt-6 text-sm font-semibold text-brand-300">{{ project.category }} · {{ project.industry }}</p>
        <h2 class="mt-2 text-3xl font-bold text-white sm:text-4xl">{{ project.name }}</h2>
        <p class="mt-2 text-lg text-slate-300">{{ project.tagline }}</p>
        <p class="mt-4 leading-relaxed text-slate-400">{{ project.shortDescription }}</p>
        <ul class="mt-6 grid gap-2.5 sm:grid-cols-2">
          <li v-for="feature in project.features.slice(0, 4)" :key="feature" class="flex items-center gap-2.5 text-sm text-slate-300">
            <span class="grid size-5 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300">
              <Check class="size-3" aria-hidden="true" />
            </span>
            {{ feature }}
          </li>
        </ul>
        <div class="mt-6 flex flex-wrap gap-1.5">
          <TechBadge v-for="tech in project.technologies" :key="tech" :name="tech" tone="dark" />
        </div>
        <div class="mt-8">
          <BaseButton :to="`/projects/${project.slug}`" :trailing-icon="ArrowRight">View case study</BaseButton>
        </div>
      </div>
      <NuxtLink
        :to="`/projects/${project.slug}`"
        class="block overflow-hidden rounded-2xl ring-1 ring-white/10 transition-transform duration-500 group-hover:-translate-y-1"
        :aria-label="`View ${project.name} details`"
      >
        <div class="aspect-[16/10]">
          <ProjectImage :src="project.thumbnail" :alt="`${project.name} interface preview`" eager />
        </div>
      </NuxtLink>
    </div>
  </article>
</template>
