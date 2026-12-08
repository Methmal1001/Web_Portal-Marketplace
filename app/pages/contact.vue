<script setup>
import { company } from '~/data/company'

const nextSteps = [
  { title: 'We review your message', text: 'A member of our team reads your requirements carefully.' },
  { title: 'Discovery call', text: 'We schedule a short call to understand your goals and constraints.' },
  { title: 'Proposal & estimate', text: 'You receive a clear proposal with scope, timeline and cost.' },
]

useSeoMeta({
  title: 'Contact',
  description: `Get in touch with ${company.name} to discuss your web, mobile or enterprise software project.`,
  ogTitle: `Contact ${company.name}`,
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Contact"
      title="Let's discuss your project"
      :description="`Tell us what you'd like to build or improve. ${company.responseTime}`"
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Contact' }]"
    />

    <section class="bg-slate-50 py-16 lg:py-24">
      <div class="container-page grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div class="space-y-10 lg:col-span-5">
          <ContactInfo />
          <div>
            <h2 class="text-lg font-bold text-slate-900">What happens next?</h2>
            <ol class="mt-5 space-y-5">
              <li v-for="(step, i) in nextSteps" :key="step.title" class="flex gap-4">
                <span class="grid size-8 shrink-0 place-items-center rounded-full bg-ink-900 font-display text-sm font-bold text-white">{{ i + 1 }}</span>
                <div>
                  <h3 class="text-base font-semibold text-slate-900">{{ step.title }}</h3>
                  <p class="mt-1 text-sm text-slate-600">{{ step.text }}</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
        <div class="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  </div>
</template>
