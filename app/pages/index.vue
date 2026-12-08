<script setup>
import { company } from '~/data/company'

useSeoMeta({
  description: company.description,
  ogTitle: `${company.name} · ${company.tagline}`,
  ogDescription: company.description,
})
</script>

<template>
  <div>
    <HeroSection />
    <FeaturedProjects />
    <ServicesOverview />
    <WhyChooseUs />
    <TechnologyStack />
    <StatisticsSection />
    <ContactCTA />
  </div>
</template>
