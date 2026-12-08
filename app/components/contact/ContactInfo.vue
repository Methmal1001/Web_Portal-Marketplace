<script setup>
import { Clock, Mail, MapPin, Phone } from '@lucide/vue'
import { company } from '~/data/company'

const items = [
  { icon: Mail, label: 'Email us', value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: 'Call us', value: company.phone, href: `tel:${company.phoneHref}` },
  { icon: MapPin, label: 'Visit us', value: company.location },
  { icon: Clock, label: 'Working hours', value: company.workingHours },
]
</script>

<template>
  <div class="space-y-4">
    <component
      :is="item.href ? 'a' : 'div'"
      v-for="item in items"
      :key="item.label"
      :href="item.href"
      :class="[
        'flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft',
        item.href ? 'group transition hover:border-brand-200 hover:shadow-lift' : '',
      ]"
    >
      <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
        <component :is="item.icon" class="size-5" aria-hidden="true" />
      </span>
      <div>
        <p class="text-sm font-medium text-slate-500">{{ item.label }}</p>
        <p class="mt-0.5 font-semibold break-words text-slate-900">{{ item.value }}</p>
      </div>
    </component>

    <div class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-soft">
      <p class="text-sm font-medium text-slate-500">Follow us</p>
      <ul class="mt-3 flex gap-2">
        <li v-for="social in company.socials" :key="social.name">
          <a
            :href="social.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="social.name"
            class="grid size-10 place-items-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-ink-900 hover:text-white"
          >
            <SocialIcon :name="social.icon" class="size-4" />
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>
