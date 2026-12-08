# Novacode Studio: Software Company & Product Showcase Website

A premium marketing website for a software development company, built to showcase software products and generate project inquiries.

**Frontend only.** All content is dummy data in `app/data/`. There is no backend, database, API or authentication.

## Tech stack

- [Nuxt 4](https://nuxt.com) (Vue 3, SSR)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`
- [Lucide](https://lucide.dev) icons (`@lucide/vue`)
- Fonts: Plus Jakarta Sans (headings) and Inter (body), from Google Fonts

## Getting started

Requires **Node.js 20.19+** (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # preview the production build
npm run generate   # optional: static site output in .output/public
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Home: hero, featured projects, services, why choose us, tech stack, statistics, CTA |
| `/projects` | Portfolio with search, category filters, sorting, grid/list view and a featured spotlight (state is kept in the URL) |
| `/projects/:slug` | Dynamic project details: overview, problem/solution, features, gallery lightbox, related projects |
| `/services` | Detailed services with capabilities, technologies and benefits |
| `/about` | Company introduction, vision, mission, philosophy, values, expertise, approach |
| `/contact` | Contact details and a form with client-side validation and simulated submission |

Unknown routes and project slugs show a custom 404 page (`app/error.vue`).

## Project structure

```
app/
  assets/css/main.css      Design tokens (colours, fonts, shadows) and utilities
  components/
    common/                BaseButton, SectionHeading, PageHero, TechBadge, StatusBadge, AppLogo, AppIcon, SocialIcon
    layout/                AppHeader, MobileNavigation, AppFooter
    home/                  HeroSection, FeaturedProjects, ServicesOverview, WhyChooseUs, TechnologyStack, StatisticsSection, ContactCTA
    projects/              ProjectCard, ProjectFilters, ProjectSpotlight, ProjectOverview, ProjectGallery, ProjectImage, RelatedProjects, ProjectEmptyState
    services/              ServiceCard, ServiceDetail
    about/                 ProcessSteps
    contact/               ContactForm, ContactInfo, FormField
  composables/useProjects.js   Search, filter, sort and related-project logic (swap for API calls later)
  data/                    projects, services, technologies, statistics, company (all dummy content)
  pages/                   File-based routes
  plugins/reveal.js        v-reveal scroll animation directive
  utils/icons.js           Maps icon names used in data to Lucide components
public/images/projects/<slug>/   Placeholder UI mockups (thumbnail + 3 gallery screens)
scripts/generate-mockups.mjs     Regenerates the placeholder mockups
```

Components are auto-imported by file name (`pathPrefix: false`).

## Replacing the dummy content

- **Company details:** `app/data/company.js` (name, email, phone, address, social links, about copy)
- **Projects:** `app/data/projects.js`. Every project uses the same structure. Set `demoUrl` to a full URL to make the Live Demo button open it. When it's empty, the button sends visitors to the contact form as a demo request.
- **Screenshots:** put real images in `public/images/projects/<slug>/` and update `thumbnail` / `gallery` in `projects.js`.
- **Statistics:** `app/data/statistics.js` holds illustrative figures. Replace them with real numbers and set `showDisclaimer = false`.
- **Contact form:** `app/components/contact/ContactForm.vue`. Replace `submitInquiry` with a real API call and set `DEMO_MODE = false`.

## Future backend integration

Data access goes through `useProjects()` and plain data modules, so moving to an API mainly means replacing those functions with `useFetch`/`$fetch` calls. Pages and components can stay as they are.
