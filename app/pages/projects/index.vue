<script setup>
const route = useRoute()
const router = useRouter()
const { categories, categoryCounts, sortOptions, featuredProjects, filterProjects } = useProjects()

const DEFAULTS = { category: 'All', sort: 'featured', view: 'grid', q: '' }
const validCategory = (c) => (categories.includes(c) ? c : 'All')
const validSort = (s) => (sortOptions.some((o) => o.value === s) ? s : 'featured')

// Filter state lives in the URL so filtered views can be shared and survive reloads.
const search = ref(String(route.query.q ?? ''))
const category = ref(validCategory(route.query.category))
const sort = ref(validSort(route.query.sort))
const view = ref(route.query.view === 'list' ? 'list' : 'grid')

const results = computed(() => filterProjects({ search: search.value, category: category.value, sort: sort.value }))
const spotlight = featuredProjects(1)[0]
const isFiltered = computed(() => category.value !== 'All' || search.value.trim() !== '')

watch([search, category, sort, view], () => {
  const query = {}
  if (search.value.trim()) query.q = search.value.trim()
  if (category.value !== DEFAULTS.category) query.category = category.value
  if (sort.value !== DEFAULTS.sort) query.sort = sort.value
  if (view.value !== DEFAULTS.view) query.view = view.value
  router.replace({ query })
})

// Keep state in sync when the query changes externally (e.g. clicking "Projects" in the nav).
watch(
  () => route.query,
  (q) => {
    if (String(q.q ?? '') !== search.value.trim()) search.value = String(q.q ?? '')
    category.value = validCategory(q.category)
    sort.value = validSort(q.sort)
    view.value = q.view === 'list' ? 'list' : 'grid'
  },
)

const resetFilters = () => {
  search.value = ''
  category.value = 'All'
  sort.value = 'featured'
}

useSeoMeta({
  title: 'Projects',
  description: 'Explore our portfolio of web applications, mobile apps, enterprise systems, e-commerce platforms and AI-powered solutions.',
  ogTitle: 'Our Projects & Portfolio',
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Portfolio"
      title="Software we've designed and built"
      description="Explore e-commerce platforms, enterprise systems, management portals, mobile apps and AI-powered tools, each built to solve a real business challenge."
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Projects' }]"
    />

    <section class="bg-slate-50 pt-12 pb-20 lg:pt-16 lg:pb-28">
      <div class="container-page">
        <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0 -translate-y-2" leave-active-class="transition duration-200" leave-to-class="opacity-0">
          <div v-if="spotlight && !isFiltered" class="mb-14">
            <ProjectSpotlight :project="spotlight" />
          </div>
        </Transition>

        <ProjectFilters
          v-model:search="search"
          v-model:category="category"
          v-model:sort="sort"
          v-model:view="view"
          :categories="categories"
          :counts="categoryCounts"
          :sort-options="sortOptions"
          :result-count="results.length"
        />

        <div class="mt-8">
          <TransitionGroup
            v-if="results.length"
            tag="div"
            name="grid"
            :class="['relative grid gap-6', view === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1']"
          >
            <ProjectCard v-for="(project, i) in results" :key="project.slug" :project="project" :layout="view" :eager="i < 3" />
          </TransitionGroup>
          <ProjectEmptyState v-else :search="search" @reset="resetFilters" />
        </div>
      </div>
    </section>

    <ContactCTA title="Don't see exactly what you need?" description="Every business is different. Tell us about your requirements and we'll design a solution around your processes, users and goals." />
  </div>
</template>

<style scoped>
.grid-enter-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.grid-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.grid-leave-active {
  display: none;
}
.grid-move {
  transition: transform 0.35s ease;
}
</style>
