import { projects, projectCategories, projectStatuses } from '~/data/projects'

export const projectSortOptions = [
  { value: 'featured', label: 'Featured first' },
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name-asc', label: 'Name (A–Z)' },
  { value: 'name-desc', label: 'Name (Z–A)' },
]

const byNewest = (a, b) => b.completedAt.localeCompare(a.completedAt)

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b),
  newest: byNewest,
  oldest: (a, b) => a.completedAt.localeCompare(b.completedAt),
  'name-asc': (a, b) => a.name.localeCompare(b.name),
  'name-desc': (a, b) => b.name.localeCompare(a.name),
}

/**
 * Project catalogue access. Today it reads static data; to move to a backend,
 * replace these functions with API calls (e.g. useFetch('/api/projects')).
 */
export function useProjects() {
  const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug) ?? null

  const featuredProjects = (limit = 4) => projects.filter((p) => p.featured).sort(byNewest).slice(0, limit)

  /** Same category first, then projects sharing the most technologies. */
  const getRelatedProjects = (project, limit = 3) =>
    projects
      .filter((p) => p.id !== project.id)
      .map((p) => ({
        p,
        score: (p.category === project.category ? 10 : 0) + p.technologies.filter((t) => project.technologies.includes(t)).length,
      }))
      .sort((a, b) => b.score - a.score || byNewest(a.p, b.p))
      .slice(0, limit)
      .map(({ p }) => p)

  const filterProjects = ({ search = '', category = 'All', sort = 'featured' } = {}) => {
    const term = search.trim().toLowerCase()
    return projects
      .filter((p) => category === 'All' || p.category === category)
      .filter(
        (p) =>
          !term ||
          p.name.toLowerCase().includes(term) ||
          p.tagline.toLowerCase().includes(term) ||
          p.technologies.some((t) => t.toLowerCase().includes(term)),
      )
      .sort(sorters[sort] ?? sorters.featured)
  }

  const categoryCounts = Object.fromEntries(
    ['All', ...projectCategories].map((c) => [c, c === 'All' ? projects.length : projects.filter((p) => p.category === c).length]),
  )

  return {
    projects,
    categories: projectCategories,
    statuses: projectStatuses,
    categoryCounts,
    sortOptions: projectSortOptions,
    getProjectBySlug,
    featuredProjects,
    getRelatedProjects,
    filterProjects,
  }
}
