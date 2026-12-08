<script setup>
/** Project preview image with a skeleton while loading. Swap for <NuxtImg> if @nuxt/image is added later. */
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
  eager: { type: Boolean, default: false },
  imgClass: { type: String, default: '' },
})

const img = ref(null)
const loaded = ref(false)
onMounted(() => {
  if (img.value?.complete) loaded.value = true
})
watch(
  () => props.src,
  () => {
    loaded.value = false
  },
)
</script>

<template>
  <div class="relative size-full overflow-hidden bg-slate-100">
    <div v-if="!loaded" class="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 to-slate-200" aria-hidden="true" />
    <img
      ref="img"
      :src="src"
      :alt="alt"
      width="1600"
      height="1000"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      :class="['size-full object-cover transition-opacity duration-500', loaded ? 'opacity-100' : 'opacity-0', imgClass]"
      @load="loaded = true"
    />
  </div>
</template>
