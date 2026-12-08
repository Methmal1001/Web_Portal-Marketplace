<script setup>
import { ArrowLeft, FolderSearch, House } from '@lucide/vue'

const props = defineProps({ error: { type: Object, required: true } })

const is404 = computed(() => props.error?.statusCode === 404)
const isProject = computed(() => is404.value && String(props.error?.url ?? useRoute().path).includes('/projects/'))

const heading = computed(() => (isProject.value ? 'Project not found' : is404.value ? 'Page not found' : 'Something went wrong'))
const message = computed(() =>
  isProject.value
    ? "The project you're looking for doesn't exist or may have been moved. Browse our portfolio to find similar work."
    : is404.value
      ? "Sorry, we couldn't find the page you're looking for. It may have been moved or the link may be incorrect."
      : 'An unexpected error occurred. Please try again or return to the homepage.',
)

useHead({ title: computed(() => heading.value) })

const goHome = () => clearError({ redirect: '/' })
const goProjects = () => clearError({ redirect: '/projects' })
</script>

<template>
  <NuxtLayout>
    <section class="relative isolate flex min-h-[80vh] items-center overflow-hidden bg-ink-950 pt-32 pb-20">
      <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10" aria-hidden="true" />
      <div class="absolute top-0 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[130px]" aria-hidden="true" />
      <div class="container-page text-center">
        <p class="text-gradient font-display text-8xl font-extrabold sm:text-9xl">{{ error.statusCode || 500 }}</p>
        <h1 class="mt-6 text-3xl font-bold text-white sm:text-4xl">{{ heading }}</h1>
        <p class="mx-auto mt-4 max-w-lg text-lg text-slate-400">{{ message }}</p>
        <div class="mt-10 flex flex-wrap justify-center gap-3">
          <BaseButton size="lg" :icon="House" @click="goHome">Back to home</BaseButton>
          <BaseButton size="lg" variant="outline-light" :icon="isProject ? FolderSearch : ArrowLeft" @click="goProjects">Browse projects</BaseButton>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
