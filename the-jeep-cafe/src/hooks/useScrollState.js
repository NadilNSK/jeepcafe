import { useEffect, useState } from 'react'

/**
 * Smoothly scrolls to a target section ID while compensating for the fixed navbar height.
 */
export function scrollToSection(sectionId, offset = 76) {
  const element = document.getElementById(sectionId)
  if (!element) return

  const top = element.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({
    top: Math.max(0, top),
    behavior: 'smooth',
  })
}

/**
 * Tracks whether the viewport has scrolled past a vertical threshold in pixels.
 */
export function useScrolled(threshold = 36) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => {
      setIsScrolled(window.scrollY > threshold)
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [threshold])

  return isScrolled
}

/**
 * Tracks which ordered page section ID is currently active in the viewport.
 */
export function useActiveSection(sectionIds, offset = 150) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? 'home')

  useEffect(() => {
    if (!sectionIds.length) return undefined

    let rafId = null

    const computeActive = () => {
      rafId = null
      const scrollPos = window.scrollY + offset

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 64
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1])
        return
      }

      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollPos) {
          current = id
        }
      }
      setActiveId(current)
    }

    const onScrollOrResize = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(computeActive)
    }

    computeActive()
    window.addEventListener('scroll', onScrollOrResize, { passive: true })
    window.addEventListener('resize', onScrollOrResize, { passive: true })

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScrollOrResize)
      window.removeEventListener('resize', onScrollOrResize)
    }
  }, [sectionIds, offset])

  return [activeId, setActiveId]
}
