<script setup>
/** Dark hero banner used at the top of inner pages. */
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  breadcrumbs: { type: Array, default: () => [] }, // [{ label, to }]
})
</script>

<template>
  <section class="relative isolate overflow-hidden bg-ink-950 pt-32 pb-16 sm:pt-36 sm:pb-20">
    <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
    <div
      class="animate-pulse-soft absolute -top-40 right-[-10%] -z-10 size-[36rem] rounded-full bg-brand-600/30 blur-[120px]"
      aria-hidden="true"
    />
    <div class="absolute -bottom-48 left-[-10%] -z-10 size-[28rem] rounded-full bg-accent-500/15 blur-[120px]" aria-hidden="true" />

    <div class="container-page">
      <nav v-if="breadcrumbs.length" aria-label="Breadcrumb" class="mb-6">
        <ol class="flex flex-wrap items-center gap-2 text-sm text-slate-400">
          <li v-for="(crumb, i) in breadcrumbs" :key="crumb.label" class="flex items-center gap-2">
            <NuxtLink v-if="crumb.to" :to="crumb.to" class="transition-colors hover:text-white">{{ crumb.label }}</NuxtLink>
            <span v-else class="text-slate-200" aria-current="page">{{ crumb.label }}</span>
            <span v-if="i < breadcrumbs.length - 1" class="text-slate-600" aria-hidden="true">/</span>
          </li>
        </ol>
      </nav>
      <div class="max-w-3xl">
        <p v-if="eyebrow" class="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wide text-brand-200">
          <span class="size-1.5 rounded-full bg-brand-400" aria-hidden="true" />
          {{ eyebrow }}
        </p>
        <h1 class="text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl lg:text-[3.4rem]">
          <slot name="title">{{ title }}</slot>
        </h1>
        <p v-if="description" class="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">{{ description }}</p>
        <div v-if="$slots.default" class="mt-8">
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>
