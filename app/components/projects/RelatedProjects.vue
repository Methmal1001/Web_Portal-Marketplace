<script setup>
import { ArrowRight } from '@lucide/vue'

defineProps({ projects: { type: Array, required: true } })
</script>

<template>
  <section class="section-y bg-slate-50">
    <div class="container-page">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow="Keep exploring" title="Related projects" align="left" />
        <BaseButton to="/projects" variant="secondary" :trailing-icon="ArrowRight" class="self-start sm:self-auto">All projects</BaseButton>
      </div>
      <div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="(project, i) in projects" :key="project.slug" v-reveal="i * 80" :project="project" :max-tech="3" />
      </div>
    </div>
  </section>
</template>
