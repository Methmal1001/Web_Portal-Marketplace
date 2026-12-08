<script setup>
import { technologies, technologyGroups } from '~/data/technologies'

const active = ref('All')
const visible = computed(() => (active.value === 'All' ? technologies : technologies.filter((t) => t.group === active.value)))
</script>

<template>
  <section class="section-y bg-white">
    <div class="container-page">
      <SectionHeading
        eyebrow="Technology stack"
        title="Built with proven, modern technology"
        description="We choose the right tools for each project, balancing performance, maintainability and long-term support."
      />

      <div class="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter technologies">
        <button
          v-for="group in ['All', ...technologyGroups]"
          :key="group"
          type="button"
          :aria-pressed="active === group"
          :class="[
            'rounded-full px-4 py-2 text-sm font-medium transition-all duration-200',
            active === group ? 'bg-ink-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900',
          ]"
          @click="active = group"
        >
          {{ group }}
        </button>
      </div>

      <TransitionGroup tag="ul" name="tech" class="relative mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        <li
          v-for="tech in visible"
          :key="tech.name"
          class="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lift"
        >
          <span
            class="grid size-14 place-items-center rounded-xl bg-ink-900 font-display text-lg font-bold ring-1 ring-ink-700 transition-transform duration-300 group-hover:scale-105"
            :style="{ color: tech.color }"
            aria-hidden="true"
          >
            {{ tech.mark }}
          </span>
          <span class="mt-4 text-sm font-semibold text-slate-900">{{ tech.name }}</span>
          <span class="mt-1 text-xs text-slate-500">{{ tech.description }}</span>
        </li>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.tech-enter-active,
.tech-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.tech-enter-from,
.tech-leave-to {
  opacity: 0;
  transform: scale(0.94);
}
.tech-leave-active {
  position: absolute;
  visibility: hidden;
}
.tech-move {
  transition: transform 0.3s ease;
}
</style>
