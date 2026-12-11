import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MapPin, Menu, Phone, X } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { CONTACT_INFO, NAV_LINKS } from '../../data/restaurantData'
import { scrollToSection, useActiveSection, useScrolled } from '../../hooks/useScrollState'
import { BrandLogo } from '../brand/BrandLogo'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const SECTION_IDS = NAV_LINKS.map((item) => item.id)

/**
 * Sticky transparent-to-blurred navigation bar featuring the original THE JEEP CAFE logo,
 * section scroll links with active gold indicator, Call Us CTA, and animated mobile drawer.
 */
export function Navbar() {
  const isScrolled = useScrolled(36)
  const [activeId, setActiveId] = useActiveSection(SECTION_IDS, 150)
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!mobileOpen) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen])

  const handleNavigate = (event, targetId) => {
    event.preventDefault()
    setActiveId(targetId)
    setMobileOpen(false)
    scrollToSection(targetId, targetId === 'home' ? 0 : 76)
  }

  const handleCallClick = (event) => {
    setMobileOpen(false)
    if (CONTACT_INFO.phoneHref) return
    event.preventDefault()
    setActiveId('contact')
    scrollToSection('contact', 76)
  }

  const headerSurfaceClass =
    isScrolled || mobileOpen
      ? 'bg-canvas/88 backdrop-blur-md border-b border-gold/18 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.9)]'
      : 'bg-gradient-to-b from-canvas/80 via-canvas/35 to-transparent border-b border-transparent'

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${headerSurfaceClass}`}
      >
        <Container className="flex h-20 items-center justify-between gap-4">
          {/* Left: Official Shop-Front Logo */}
          <a
            href="#home"
            onClick={(event) => handleNavigate(event, 'home')}
            aria-label="THE JEEP CAFE — Back to top"
            className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
          >
            <span className="hidden md:inline-flex">
              <BrandLogo variant="main" size="sm" priority />
            </span>
            <span className="md:hidden inline-flex">
              <BrandLogo variant="mobile" size="sm" priority />
            </span>
          </a>

          {/* Right: Desktop Navigation Links + Gold Call Us CTA */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(event) => handleNavigate(event, link.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative py-2 font-sans text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:text-gold-light ${
                        isActive ? 'text-gold-light' : 'text-cream/85 hover:text-gold-light'
                      }`}
                    >
                      {link.label}
                      {isActive ? (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-gold-light to-transparent"
                        />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>

            <Button
              variant="primary"
              size="sm"
              href={CONTACT_INFO.phoneHref ?? '#contact'}
              onClick={handleCallClick}
              leftIcon={<Phone className="h-3.5 w-3.5" />}
            >
              Call Us
            </Button>
          </nav>

          {/* Right: Mobile/Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Button
              variant="primary"
              size="sm"
              href={CONTACT_INFO.phoneHref ?? '#contact'}
              onClick={handleCallClick}
              leftIcon={<Phone className="h-3.5 w-3.5" />}
              className="hidden sm:inline-flex"
            >
              Call Us
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-surface/80 text-cream hover:border-gold-light/60 hover:text-gold-light transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      {/* Animated Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: BRAND_MOTION.durationFast, ease: BRAND_MOTION.easeLuxury }}
            className="fixed inset-0 z-40 lg:hidden bg-canvas/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
              transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
              onClick={(event) => event.stopPropagation()}
              className="mt-20 border-b border-gold/20 bg-canvas/95 backdrop-blur-xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.95)]"
            >
              <Container className="py-7 space-y-6">
                <ul className="space-y-1.5">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = activeId === link.id
                    return (
                      <motion.li
                        key={link.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: prefersReducedMotion ? 0 : 0.05 + index * 0.045,
                          duration: BRAND_MOTION.durationBase,
                          ease: BRAND_MOTION.easeLuxury,
                        }}
                      >
                        <a
                          href={`#${link.id}`}
                          onClick={(event) => handleNavigate(event, link.id)}
                          aria-current={isActive ? 'location' : undefined}
                          className={`flex items-center justify-between rounded-lg px-4 py-3 font-display text-2xl font-medium transition-colors duration-250 ${
                            isActive
                              ? 'bg-surface/90 text-gold-light border border-gold/25'
                              : 'text-cream/90 hover:bg-surface/55 hover:text-gold-light border border-transparent'
                          }`}
                        >
                          <span>{link.label}</span>
                          {isActive ? (
                            <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />
                          ) : null}
                        </a>
                      </motion.li>
                    )
                  })}
                </ul>

                <div className="h-px w-full jc-gold-hairline" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.18em] text-cream-muted">
                    <MapPin className="h-3.5 w-3.5 text-gold" />
                    <span>{CONTACT_INFO.location}</span>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    href={CONTACT_INFO.phoneHref ?? '#contact'}
                    onClick={handleCallClick}
                    leftIcon={<Phone className="h-4 w-4" />}
                    className="w-full sm:w-auto"
                  >
                    Call Us
                  </Button>
                </div>
              </Container>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
