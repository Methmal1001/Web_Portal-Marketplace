<script setup>
import { ArrowUpRight, Star } from '@lucide/vue'

const props = defineProps({
  project: { type: Object, required: true },
  layout: { type: String, default: 'grid' }, // grid | list
  eager: { type: Boolean, default: false },
  maxTech: { type: Number, default: 4 },
})

const to = computed(() => `/projects/${props.project.slug}`)
const visibleTech = computed(() => props.project.technologies.slice(0, props.maxTech))
const hiddenTech = computed(() => props.project.technologies.length - visibleTech.value.length)
const isList = computed(() => props.layout === 'list')
</script>

<template>
  <article
    :class="[
      'group relative flex overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lift',
      isList ? 'flex-col md:flex-row' : 'flex-col',
    ]"
  >
    <div :class="['relative shrink-0 overflow-hidden', isList ? 'aspect-[16/10] md:aspect-auto md:w-[42%]' : 'aspect-[16/10]']">
      <ProjectImage
        :src="project.thumbnail"
        :alt="`${project.name} preview`"
        :eager="eager"
        img-class="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div class="absolute top-3 left-3 flex flex-wrap gap-2">
        <StatusBadge :status="project.status" overlay />
        <span
          v-if="project.featured"
          class="inline-flex items-center gap-1 rounded-full bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/10 backdrop-blur"
        >
          <Star class="size-3 fill-amber-400 text-amber-400" aria-hidden="true" /> Featured
        </span>
      </div>
    </div>

    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <div class="flex items-center gap-2 text-xs font-semibold">
        <span class="text-brand-600">{{ project.category }}</span>
        <span class="text-slate-300" aria-hidden="true">•</span>
        <span class="text-slate-500">{{ project.year }}</span>
      </div>
      <h3 class="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
        <NuxtLink :to="to" class="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline">
          {{ project.name }}
        </NuxtLink>
      </h3>
      <p class="mt-1 text-sm font-medium text-slate-500">{{ project.tagline }}</p>
      <p class="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">{{ project.shortDescription }}</p>

      <div class="mt-4 flex flex-wrap gap-1.5">
        <TechBadge v-for="tech in visibleTech" :key="tech" :name="tech" />
        <span v-if="hiddenTech > 0" class="inline-flex items-center px-1 text-xs font-medium text-slate-500">+{{ hiddenTech }} more</span>
      </div>

      <div class="mt-auto flex items-center justify-between pt-5">
        <span class="text-sm font-semibold text-slate-900 transition-colors group-hover:text-brand-600">View project details</span>
        <span
          class="grid size-9 place-items-center rounded-full bg-slate-100 text-slate-700 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white"
          aria-hidden="true"
        >
          <ArrowUpRight class="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
    </div>
  </article>
</template>
