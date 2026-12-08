<script setup>
import { ArrowUp, Clock, Mail, MapPin, Phone } from '@lucide/vue'
import { company, navigation } from '~/data/company'
import { services } from '~/data/services'

const year = new Date().getFullYear()
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="relative overflow-hidden bg-ink-950 text-slate-400">
    <div class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" aria-hidden="true" />
    <div class="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
      <div class="lg:col-span-4">
        <AppLogo />
        <p class="mt-5 max-w-sm text-sm leading-relaxed">{{ company.description }}</p>
        <ul class="mt-6 flex gap-2" aria-label="Social media">
          <li v-for="social in company.socials" :key="social.name">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.name"
              class="grid size-10 place-items-center rounded-lg text-slate-400 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white hover:ring-white/20"
            >
              <SocialIcon :name="social.icon" class="size-4" />
            </a>
          </li>
        </ul>
      </div>

      <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
        <div>
          <h2 class="text-sm font-semibold text-white">Quick links</h2>
          <ul class="mt-4 space-y-3 text-sm">
            <li v-for="item in navigation" :key="item.to">
              <NuxtLink :to="item.to" class="transition-colors hover:text-white">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 class="text-sm font-semibold text-white">Services</h2>
          <ul class="mt-4 space-y-3 text-sm">
            <li v-for="service in services.slice(0, 6)" :key="service.slug">
              <NuxtLink :to="`/services#${service.slug}`" class="transition-colors hover:text-white">{{ service.title }}</NuxtLink>
            </li>
          </ul>
        </div>
        <div class="col-span-2 sm:col-span-1">
          <h2 class="text-sm font-semibold text-white">Contact</h2>
          <ul class="mt-4 space-y-3.5 text-sm">
            <li>
              <a :href="`mailto:${company.email}`" class="flex items-start gap-3 transition-colors hover:text-white">
                <Mail class="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />{{ company.email }}
              </a>
            </li>
            <li>
              <a :href="`tel:${company.phoneHref}`" class="flex items-start gap-3 transition-colors hover:text-white">
                <Phone class="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />{{ company.phone }}
              </a>
            </li>
            <li class="flex items-start gap-3"><MapPin class="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />{{ company.location }}</li>
            <li class="flex items-start gap-3"><Clock class="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />{{ company.workingHours }}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs sm:flex-row">
        <p>© {{ year }} {{ company.name }}. All rights reserved.</p>
        <button type="button" class="inline-flex items-center gap-2 transition-colors hover:text-white" @click="scrollToTop">
          Back to top <ArrowUp class="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </footer>
</template>
