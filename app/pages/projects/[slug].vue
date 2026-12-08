<script setup>
import { ArrowRight, Check, CircleCheck, Lightbulb, Target } from '@lucide/vue'

definePageMeta({ key: (route) => route.path })

const route = useRoute()
const { getProjectBySlug, getRelatedProjects } = useProjects()

const project = getProjectBySlug(String(route.params.slug))
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}
const related = getRelatedProjects(project, 3)

useSeoMeta({
  title: `${project.name} – ${project.tagline}`,
  description: project.shortDescription,
  ogTitle: `${project.name} · ${project.tagline}`,
  ogDescription: project.shortDescription,
  ogImage: project.thumbnail,
})
</script>

<template>
  <div>
    <ProjectOverview :project="project" />

    <section class="section-y bg-white">
      <div class="container-page grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <div class="min-w-0 space-y-16">
          <div>
            <SectionHeading eyebrow="Project overview" :title="`About ${project.name}`" align="left" />
            <p class="mt-5 text-lg leading-relaxed text-slate-600">{{ project.description }}</p>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div v-reveal class="rounded-2xl border border-rose-100 bg-rose-50/50 p-6">
              <span class="grid size-11 place-items-center rounded-xl bg-white text-rose-500 shadow-soft"><Target class="size-5" aria-hidden="true" /></span>
              <h3 class="mt-5 text-lg font-bold text-slate-900">The business problem</h3>
              <p class="mt-2 leading-relaxed text-slate-600">{{ project.problem }}</p>
            </div>
            <div v-reveal="100" class="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-6">
              <span class="grid size-11 place-items-center rounded-xl bg-white text-emerald-600 shadow-soft"><Lightbulb class="size-5" aria-hidden="true" /></span>
              <h3 class="mt-5 text-lg font-bold text-slate-900">Our solution</h3>
              <p class="mt-2 leading-relaxed text-slate-600">{{ project.solution }}</p>
            </div>
          </div>

          <div>
            <h2 class="text-2xl font-bold text-slate-900">Main features</h2>
            <ul class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <li v-for="feature in project.features" :key="feature" class="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 shadow-soft">
                <span class="grid size-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600"><Check class="size-3.5" aria-hidden="true" /></span>
                <span class="text-sm font-medium text-slate-800">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="text-2xl font-bold text-slate-900">Key functionalities</h2>
            <div class="mt-6 grid gap-5 sm:grid-cols-2">
              <div v-for="(item, i) in project.keyFunctionalities" :key="item.title" v-reveal="(i % 2) * 80" class="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-6">
                <span class="font-display text-sm font-bold text-brand-600">{{ String(i + 1).padStart(2, '0') }}</span>
                <h3 class="mt-2 text-lg font-semibold text-slate-900">{{ item.title }}</h3>
                <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ item.description }}</p>
              </div>
            </div>
          </div>

          <div>
            <h2 class="text-2xl font-bold text-slate-900">Outcomes</h2>
            <ul class="mt-5 space-y-3">
              <li v-for="outcome in project.outcomes" :key="outcome" class="flex items-start gap-3 text-slate-700">
                <CircleCheck class="mt-0.5 size-5 shrink-0 text-emerald-500" aria-hidden="true" />{{ outcome }}
              </li>
            </ul>
          </div>
        </div>

        <aside class="space-y-5 lg:sticky lg:top-28 lg:self-start">
          <div class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-soft">
            <h2 class="text-base font-bold text-slate-900">Project details</h2>
            <dl class="mt-4 divide-y divide-slate-100 text-sm">
              <div class="flex justify-between gap-4 py-3">
                <dt class="text-slate-500">Category</dt>
                <dd class="text-right font-medium text-slate-900">{{ project.category }}</dd>
              </div>
              <div class="flex justify-between gap-4 py-3">
                <dt class="text-slate-500">Industry</dt>
                <dd class="text-right font-medium text-slate-900">{{ project.industry }}</dd>
              </div>
              <div class="flex justify-between gap-4 py-3">
                <dt class="text-slate-500">Platforms</dt>
                <dd class="text-right font-medium text-slate-900">{{ project.platforms.join(', ') }}</dd>
              </div>
              <div class="flex items-center justify-between gap-4 py-3">
                <dt class="text-slate-500">Status</dt>
                <dd><StatusBadge :status="project.status" /></dd>
              </div>
            </dl>
            <h3 class="mt-5 text-sm font-semibold text-slate-900">Technologies used</h3>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <TechBadge v-for="tech in project.technologies" :key="tech" :name="tech" size="md" />
            </div>
          </div>

          <div class="relative isolate overflow-hidden rounded-2xl bg-ink-950 p-6">
            <div class="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-brand-600/40 blur-3xl" aria-hidden="true" />
            <h2 class="text-lg font-bold text-white">Need a similar solution?</h2>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">We can tailor a platform like {{ project.name }} to your business processes, branding and users.</p>
            <BaseButton :to="{ path: '/contact', query: { project: project.slug } }" block class="mt-5" :trailing-icon="ArrowRight">Request Similar Solution</BaseButton>
          </div>
        </aside>
      </div>
    </section>

    <section v-if="project.gallery.length" class="border-t border-slate-100 bg-white pb-20 lg:pb-28">
      <div class="container-page pt-16 lg:pt-20">
        <SectionHeading eyebrow="Screens" title="UI screenshots & gallery" description="A closer look at key screens. Click any image to enlarge." align="left" />
        <div class="mt-10">
          <ProjectGallery :images="project.gallery" :title="project.name" />
        </div>
      </div>
    </section>

    <RelatedProjects :projects="related" />
    <ContactCTA />
  </div>
</template>
