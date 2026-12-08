<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  align: { type: String, default: 'center' }, // center | left
  dark: { type: Boolean, default: false },
  as: { type: String, default: 'h2' },
})
</script>

<template>
  <div :class="['max-w-2xl', align === 'center' ? 'mx-auto text-center' : '']">
    <p
      v-if="eyebrow"
      :class="[
        'mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase',
        dark ? 'text-brand-300' : 'text-brand-600',
      ]"
    >
      <span :class="['h-px w-6', dark ? 'bg-brand-400/60' : 'bg-brand-500/50']" aria-hidden="true" />
      {{ eyebrow }}
    </p>
    <component
      :is="as"
      :class="['text-3xl leading-[1.15] font-bold sm:text-4xl', dark ? 'text-white' : 'text-slate-900']"
    >
      <slot name="title">{{ title }}</slot>
    </component>
    <p v-if="description || $slots.default" :class="['mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-slate-400' : 'text-slate-600']">
      <slot>{{ description }}</slot>
    </p>
  </div>
</template>
