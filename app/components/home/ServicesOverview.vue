<script setup>
import { services } from '~/data/services'
</script>

<template>
  <section class="section-y relative overflow-hidden bg-slate-50">
    <div class="bg-grid-light mask-fade-b absolute inset-0" aria-hidden="true" />
    <div class="container-page relative">
      <SectionHeading
        eyebrow="What we build"
        title="End-to-end software development"
        description="One experienced team for strategy, design, engineering and support, so your product is built right the first time."
      />
      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <ServiceCard v-for="(service, i) in services" :key="service.slug" v-reveal="(i % 4) * 70" :service="service" />
      </div>
    </div>
  </section>
</template>
