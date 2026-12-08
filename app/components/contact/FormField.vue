<script setup>
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
})
</script>

<template>
  <div>
    <div class="mb-1.5 flex items-baseline justify-between gap-3">
      <label :for="id" class="text-sm font-medium text-slate-800">
        {{ label }}<span v-if="required" class="text-rose-500" aria-hidden="true"> *</span>
        <span v-else class="font-normal text-slate-400"> (optional)</span>
      </label>
      <slot name="aside" />
    </div>
    <slot />
    <p v-if="error" :id="`${id}-error`" class="mt-1.5 text-sm text-rose-600" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-hint`" class="mt-1.5 text-xs text-slate-500">{{ hint }}</p>
  </div>
</template>
