<script setup>
defineProps({
  name: { type: String, required: true },
  tone: { type: String, default: 'light' }, // light | dark
  size: { type: String, default: 'sm' }, // sm | md
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center rounded-md font-medium ring-1 ring-inset',
      size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2 py-0.5 text-xs',
      tone === 'dark' ? 'bg-white/5 text-slate-300 ring-white/10' : 'bg-slate-50 text-slate-700 ring-slate-200',
    ]"
  >
    {{ name }}
  </span>
</template>
