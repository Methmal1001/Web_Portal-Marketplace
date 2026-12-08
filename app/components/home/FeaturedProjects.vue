<script setup>
import { ArrowRight } from '@lucide/vue'

const { featuredProjects } = useProjects()
const items = featuredProjects(4)
</script>

<template>
  <section class="section-y bg-white">
    <div class="container-page">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Featured work"
          title="Software that powers real businesses"
          description="A selection of platforms, systems and apps we've designed and developed, from storefronts to enterprise operations."
          align="left"
        />
        <BaseButton to="/projects" variant="secondary" :trailing-icon="ArrowRight" class="self-start md:self-auto">View all projects</BaseButton>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
        <ProjectCard v-for="(project, i) in items" :key="project.slug" v-reveal="(i % 2) * 100" :project="project" />
      </div>
    </div>
  </section>
</template>
