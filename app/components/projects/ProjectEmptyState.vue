<script setup>
import { RotateCcw, SearchX } from '@lucide/vue'

defineProps({ search: { type: String, default: '' } })
defineEmits(['reset'])
</script>

<template>
  <div class="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
    <span class="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
      <SearchX class="size-6" aria-hidden="true" />
    </span>
    <h3 class="mt-5 text-lg font-bold text-slate-900">No projects match your filters</h3>
    <p class="mt-2 max-w-md text-sm text-slate-600">
      <template v-if="search">We couldn't find anything for “{{ search }}”. </template>
      Try a different keyword or category, or tell us about the solution you need.
    </p>
    <div class="mt-6 flex flex-wrap justify-center gap-3">
      <BaseButton variant="secondary" :icon="RotateCcw" @click="$emit('reset')">Reset filters</BaseButton>
      <BaseButton to="/contact">Discuss your project</BaseButton>
    </div>
  </div>
</template>
