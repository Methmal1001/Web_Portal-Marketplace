<script setup>
const props = defineProps({
  status: { type: String, required: true },
  overlay: { type: Boolean, default: false }, // for use on top of images
})

const styles = {
  Live: { dot: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50 ring-emerald-600/15', pulse: true },
  Completed: { dot: 'bg-brand-500', text: 'text-brand-700', bg: 'bg-brand-50 ring-brand-600/15' },
  Beta: { dot: 'bg-amber-500', text: 'text-amber-700', bg: 'bg-amber-50 ring-amber-600/20' },
  'In Development': { dot: 'bg-sky-500', text: 'text-sky-700', bg: 'bg-sky-50 ring-sky-600/15', pulse: true },
}
const style = computed(() => styles[props.status] ?? styles.Completed)
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset',
      overlay ? 'bg-white/95 text-slate-800 ring-black/5 shadow-sm backdrop-blur' : [style.bg, style.text],
    ]"
  >
    <span class="relative flex size-1.5">
      <span v-if="style.pulse" :class="['absolute inline-flex size-full animate-ping rounded-full opacity-60', style.dot]" />
      <span :class="['relative inline-flex size-1.5 rounded-full', style.dot]" />
    </span>
    {{ status }}
  </span>
</template>
