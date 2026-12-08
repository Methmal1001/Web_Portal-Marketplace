<script setup>
import { ArrowRight } from '@lucide/vue'
import { services } from '~/data/services'

useSeoMeta({
  title: 'Services',
  description:
    'Web and mobile application development, enterprise software, e-commerce, custom management systems, AI-powered applications, UI/UX design and API integration.',
  ogTitle: 'Software Development Services',
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Services"
      title="Software development services for growing businesses"
      description="From the first idea to launch and beyond, we design, build and support digital products that make operations smoother and customers happier."
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Services' }]"
    >
      <div class="flex flex-wrap gap-3">
        <BaseButton to="/contact" size="lg" :trailing-icon="ArrowRight">Discuss your project</BaseButton>
        <BaseButton to="/projects" size="lg" variant="outline-light">See related work</BaseButton>
      </div>
    </PageHero>

    <nav aria-label="Services" class="sticky top-[4.1rem] z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg">
      <div class="container-page">
        <ul class="mask-fade-x -mx-5 flex gap-1 overflow-x-auto px-5 py-3 sm:mx-0 sm:px-0 lg:justify-center">
          <li v-for="service in services" :key="service.slug">
            <NuxtLink
              :to="`#${service.slug}`"
              class="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <AppIcon :name="service.icon" class="size-4 text-brand-500" />
              {{ service.title }}
            </NuxtLink>
          </li>
        </ul>
      </div>
    </nav>

    <section class="section-y bg-white">
      <div class="container-page divide-y divide-slate-200/80">
        <ServiceDetail v-for="(service, i) in services" :key="service.slug" :service="service" :index="i" />
      </div>
    </section>

    <section class="section-y relative isolate overflow-hidden bg-ink-950">
      <div class="bg-grid-dark mask-fade-b absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div class="absolute -top-40 right-0 -z-10 size-[30rem] rounded-full bg-brand-600/25 blur-[130px]" aria-hidden="true" />
      <div class="container-page">
        <SectionHeading
          eyebrow="How we work"
          title="A clear, collaborative delivery process"
          description="Every engagement follows a proven process that keeps scope, budget and quality under control."
          dark
        />
        <div class="mt-12"><ProcessSteps dark /></div>
      </div>
    </section>

    <ContactCTA title="Not sure which service you need?" description="Share your idea or challenge and we'll recommend the right approach, technology and team for it." />
  </div>
</template>
