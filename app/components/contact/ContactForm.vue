<script setup>
import { ArrowRight, CircleCheck, Send, X } from '@lucide/vue'
import { projects } from '~/data/projects'
import { budgetRanges, projectTypes, services } from '~/data/services'

/**
 * Frontend-only contact form: validates on the client and simulates submission.
 * To connect a backend later, replace `submitInquiry` with an API call, e.g.
 *   await $fetch('/api/contact', { method: 'POST', body: { ...form } })
 */
const DEMO_MODE = true
const MESSAGE_MAX = 2000

const route = useRoute()

const emptyForm = () => ({ fullName: '', email: '', phone: '', subject: '', projectType: '', budget: '', message: '' })
const form = reactive(emptyForm())
const errors = reactive({})
const touched = reactive({})
const status = ref('idle') // idle | submitting | success
const submittedName = ref('')
const context = ref(null) // project or service the visitor came from

const categoryToType = {
  'Web Applications': 'Web Application',
  'Mobile Applications': 'Mobile Application',
  'Enterprise Solutions': 'Enterprise Software',
  'E-commerce': 'E-commerce Platform',
  'AI & Automation': 'AI-Powered Application',
  'Management Systems': 'Management System',
}
const serviceToType = {
  'web-application-development': 'Web Application',
  'mobile-application-development': 'Mobile Application',
  'enterprise-software-solutions': 'Enterprise Software',
  'ecommerce-applications': 'E-commerce Platform',
  'custom-management-systems': 'Management System',
  'ai-powered-applications': 'AI-Powered Application',
  'ui-ux-design': 'UI/UX Design',
  'api-development-and-integration': 'API Development & Integration',
}

// Pre-fill from links such as /contact?project=helamart or /contact?service=ui-ux-design
const prefill = () => {
  const { project: slug, inquiry, service: serviceSlug } = route.query
  const project = projects.find((p) => p.slug === slug)
  const service = services.find((s) => s.slug === serviceSlug)
  if (project) {
    const isDemo = inquiry === 'demo'
    form.subject = isDemo ? `Live demo request: ${project.name}` : `Solution similar to ${project.name}`
    form.projectType = categoryToType[project.category] ?? ''
    context.value = { label: isDemo ? 'Demo request for' : 'Similar solution to', name: project.name }
  } else if (service) {
    form.subject = `Inquiry about ${service.title}`
    form.projectType = serviceToType[service.slug] ?? ''
    context.value = { label: 'Service', name: service.title }
  } else {
    context.value = null
  }
}
prefill()
watch(() => route.query, prefill)

const rules = {
  fullName: (v) => (!v.trim() ? 'Please enter your full name.' : v.trim().length < 2 ? 'Your name must be at least 2 characters.' : ''),
  email: (v) =>
    !v.trim() ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Please enter a valid email address.' : '',
  phone: (v) => (v.trim() && !/^\+?[\d\s()-]{7,20}$/.test(v.trim()) ? 'Please enter a valid phone number (digits, spaces, + - and brackets).' : ''),
  subject: (v) => (!v.trim() ? 'Please enter a subject.' : v.trim().length < 3 ? 'The subject must be at least 3 characters.' : ''),
  projectType: (v) => (!v ? 'Please select a project type.' : ''),
  budget: () => '',
  message: (v) =>
    !v.trim()
      ? 'Please tell us a little about your project.'
      : v.trim().length < 20
        ? 'Please write at least 20 characters so we can understand your needs.'
        : v.length > MESSAGE_MAX
          ? `Please keep your message under ${MESSAGE_MAX} characters.`
          : '',
}
const fieldOrder = Object.keys(rules)

const validateField = (name) => {
  errors[name] = rules[name](form[name])
  return !errors[name]
}
const onBlur = (name) => {
  touched[name] = true
  validateField(name)
}
// Re-validate live once a field has been touched.
watch(form, () => fieldOrder.forEach((name) => touched[name] && validateField(name)))

const fieldAttrs = (name, muted = false) => ({
  id: name,
  name,
  'aria-invalid': errors[name] ? 'true' : undefined,
  'aria-describedby': errors[name] ? `${name}-error` : undefined,
  onBlur: () => onBlur(name),
  class: [
    'block w-full rounded-xl border bg-white px-4 text-sm shadow-sm transition placeholder:text-slate-400 focus:ring-4 focus:outline-none',
    muted ? 'text-slate-400' : 'text-slate-900',
    errors[name] ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-500/10' : 'border-slate-200 focus:border-brand-400 focus:ring-brand-500/10',
  ],
})

const submitInquiry = () => new Promise((resolve) => setTimeout(resolve, 1400))

const onSubmit = async () => {
  fieldOrder.forEach((name) => (touched[name] = true))
  const firstInvalid = fieldOrder.find((name) => !validateField(name))
  if (firstInvalid) {
    document.getElementById(firstInvalid)?.focus()
    return
  }
  status.value = 'submitting'
  await submitInquiry({ ...form })
  submittedName.value = form.fullName.trim().split(/\s+/)[0]
  status.value = 'success'
}

const reset = () => {
  Object.assign(form, emptyForm())
  fieldOrder.forEach((name) => {
    errors[name] = ''
    touched[name] = false
  })
  context.value = null
  status.value = 'idle'
}
</script>

<template>
  <div class="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-lift sm:p-8 lg:p-10">
    <Transition mode="out-in" enter-active-class="transition duration-300" enter-from-class="opacity-0 translate-y-2" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div v-if="status === 'success'" key="success" class="flex flex-col items-center py-10 text-center" role="status" aria-live="polite">
        <span class="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60">
          <CircleCheck class="size-8" aria-hidden="true" />
        </span>
        <h2 class="mt-6 text-2xl font-bold text-slate-900">Thank you, {{ submittedName }}!</h2>
        <p class="mt-3 max-w-md text-slate-600">
          Your message has been received. Our team will review your requirements and get back to you within one business day.
        </p>
        <p v-if="DEMO_MODE" class="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 ring-1 ring-amber-200">
          Demo mode: this form is not connected to a server yet, so no message was actually sent.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <BaseButton variant="secondary" @click="reset">Send another message</BaseButton>
          <BaseButton to="/projects" :trailing-icon="ArrowRight">Explore projects</BaseButton>
        </div>
      </div>

      <form v-else key="form" novalidate @submit.prevent="onSubmit">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-slate-900">Tell us about your project</h2>
          <p class="mt-2 text-sm text-slate-600">Fields marked with <span class="text-rose-500">*</span> are required.</p>
          <div v-if="context" class="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 py-1 pr-1.5 pl-3 text-xs font-medium text-brand-700 ring-1 ring-brand-100">
            {{ context.label }} <strong class="font-semibold">{{ context.name }}</strong>
            <NuxtLink to="/contact" class="grid size-5 place-items-center rounded-full hover:bg-brand-100" aria-label="Clear selection" @click="reset">
              <X class="size-3" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
          <FormField id="fullName" label="Full name" required :error="errors.fullName">
            <input v-model="form.fullName" v-bind="fieldAttrs('fullName')" type="text" autocomplete="name" placeholder="Jane Perera" class="h-12" />
          </FormField>
          <FormField id="email" label="Email address" required :error="errors.email">
            <input v-model="form.email" v-bind="fieldAttrs('email')" type="email" autocomplete="email" placeholder="you@company.com" class="h-12" />
          </FormField>
          <FormField id="phone" label="Phone number" :error="errors.phone">
            <input v-model="form.phone" v-bind="fieldAttrs('phone')" type="tel" autocomplete="tel" placeholder="+94 77 123 4567" class="h-12" />
          </FormField>
          <FormField id="subject" label="Subject" required :error="errors.subject">
            <input v-model="form.subject" v-bind="fieldAttrs('subject')" type="text" placeholder="e.g. New e-commerce platform" class="h-12" />
          </FormField>
          <FormField id="projectType" label="Project type" required :error="errors.projectType">
            <select v-model="form.projectType" v-bind="fieldAttrs('projectType', !form.projectType)" class="h-12 cursor-pointer">
              <option value="" disabled>Select a project type</option>
              <option v-for="type in projectTypes" :key="type" :value="type" class="text-slate-900">{{ type }}</option>
            </select>
          </FormField>
          <FormField id="budget" label="Estimated budget" :error="errors.budget">
            <select v-model="form.budget" v-bind="fieldAttrs('budget', !form.budget)" class="h-12 cursor-pointer">
              <option value="">Select a budget range</option>
              <option v-for="range in budgetRanges" :key="range" :value="range" class="text-slate-900">{{ range }}</option>
            </select>
          </FormField>
          <FormField id="message" label="Message" required :error="errors.message" hint="Share your goals, key features, timeline or any existing systems." class="sm:col-span-2">
            <template #aside>
              <span :class="['text-xs tabular-nums', form.message.length > MESSAGE_MAX ? 'text-rose-600' : 'text-slate-400']">
                {{ form.message.length }}/{{ MESSAGE_MAX }}
              </span>
            </template>
            <textarea v-model="form.message" v-bind="fieldAttrs('message')" rows="6" placeholder="Tell us what you'd like to build…" class="resize-y py-3" />
          </FormField>
        </div>

        <div class="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs text-slate-500">We'll only use your details to respond to your inquiry.</p>
          <BaseButton type="submit" size="lg" :loading="status === 'submitting'" :trailing-icon="Send">
            {{ status === 'submitting' ? 'Sending…' : 'Send message' }}
          </BaseButton>
        </div>
      </form>
    </Transition>
  </div>
</template>
