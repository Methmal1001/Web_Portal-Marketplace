<script setup>
import { company } from '~/data/company'

useHead({
  titleTemplate: (title) => (title ? `${title} · ${company.name}` : `${company.name} · ${company.tagline}`),
})

useSeoMeta({
  description: company.description,
  ogSiteName: company.name,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
