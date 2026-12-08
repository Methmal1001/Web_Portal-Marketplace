/**
 * v-reveal: fades elements in as they scroll into view.
 * Only elements that start below the fold are hidden, so server-rendered content
 * is never invisible and nothing flashes on load. Usage: v-reveal or v-reveal="150" (delay ms).
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer

  const getObserver = () => {
    if (!observer && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              observer.unobserve(entry.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
    }
    return observer
  }

  nuxtApp.vueApp.directive('reveal', {
    getSSRProps: () => ({}),
    mounted(el, binding) {
      const io = getObserver()
      if (!io) return
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
      if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
      el.classList.add('reveal')
      io.observe(el)
    },
    unmounted(el) {
      observer?.unobserve(el)
    },
  })
})
