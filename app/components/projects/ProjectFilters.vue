<script setup>
import { LayoutGrid, List, Search, X } from '@lucide/vue'

const search = defineModel('search', { type: String, default: '' })
const category = defineModel('category', { type: String, default: 'All' })
const sort = defineModel('sort', { type: String, default: 'featured' })
const view = defineModel('view', { type: String, default: 'grid' })

defineProps({
  categories: { type: Array, required: true },
  counts: { type: Object, required: true },
  sortOptions: { type: Array, required: true },
  resultCount: { type: Number, required: true },
})
</script>

<template>
  <div class="space-y-5">
    <div class="flex flex-col gap-3 md:flex-row md:items-center">
      <div class="relative flex-1">
        <label for="project-search" class="sr-only">Search projects</label>
        <Search class="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          id="project-search"
          v-model="search"
          type="search"
          placeholder="Search by project name or technology…"
          autocomplete="off"
          class="h-12 w-full rounded-xl border border-slate-200 bg-white pr-11 pl-11 text-sm text-slate-900 shadow-soft transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          v-if="search"
          type="button"
          class="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Clear search"
          @click="search = ''"
        >
          <X class="size-4" aria-hidden="true" />
        </button>
      </div>

      <div class="flex items-center gap-3">
        <label for="project-sort" class="sr-only">Sort projects</label>
        <select
          id="project-sort"
          v-model="sort"
          class="h-12 flex-1 cursor-pointer rounded-xl border border-slate-200 bg-white pr-10 pl-4 text-sm font-medium text-slate-700 shadow-soft focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10 focus:outline-none md:w-52 md:flex-none"
        >
          <option v-for="option in sortOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>

        <div class="hidden h-12 items-center rounded-xl border border-slate-200 bg-white p-1 shadow-soft sm:flex" role="group" aria-label="Display mode">
          <button
            v-for="mode in [{ value: 'grid', icon: LayoutGrid, label: 'Grid view' }, { value: 'list', icon: List, label: 'List view' }]"
            :key="mode.value"
            type="button"
            :aria-label="mode.label"
            :aria-pressed="view === mode.value"
            :class="[
              'grid size-10 place-items-center rounded-lg transition',
              view === mode.value ? 'bg-ink-900 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
            ]"
            @click="view = mode.value"
          >
            <component :is="mode.icon" class="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div class="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter by category">
        <div class="flex w-max gap-2 sm:w-auto sm:flex-wrap">
          <button
            v-for="cat in ['All', ...categories]"
            :key="cat"
            type="button"
            :aria-pressed="category === cat"
            :class="[
              'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200',
              category === cat
                ? 'border-ink-900 bg-ink-900 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900',
            ]"
            @click="category = cat"
          >
            {{ cat === 'All' ? 'All projects' : cat }}
            <span :class="['rounded-full px-1.5 text-xs', category === cat ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500']">
              {{ counts[cat] ?? 0 }}
            </span>
          </button>
        </div>
      </div>
      <p class="shrink-0 text-sm text-slate-500" aria-live="polite">
        <span class="font-semibold text-slate-900">{{ resultCount }}</span> {{ resultCount === 1 ? 'project' : 'projects' }} found
      </p>
    </div>
  </div>
</template>
