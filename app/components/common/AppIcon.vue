<script setup>
import { resolveIcon } from '~/utils/icons'

/** Renders a Lucide icon referenced by name from the data files. */
const props = defineProps({
  name: { type: String, required: true },
})
const icon = computed(() => resolveIcon(props.name))
</script>

<template>
  <component :is="icon" aria-hidden="true" />
</template>
