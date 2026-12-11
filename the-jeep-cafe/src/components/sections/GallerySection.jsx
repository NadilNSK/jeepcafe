import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ImageOff, Maximize2 } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_SECTION_CONTENT,
} from '../../data/galleryData'
import { BrandLogo } from '../brand/BrandLogo'
import { Badge } from '../ui/Badge'
import { Container } from '../ui/Container'
import { Divider } from '../ui/Divider'
import { OptimizedImage } from '../ui/OptimizedImage'
import { SectionHeading } from '../ui/SectionHeading'

const GalleryLightbox = lazy(() =>
  import('./GalleryLightbox').then((module) => ({ default: module.GalleryLightbox })),
)

/**
 * Individual gallery photograph card with fixed aspect container (zero CLS),
 * lazy loading shimmer, graceful error fallback, and subtle gold hover reveal.
 */
function GalleryCard({ item, index, forceAspectClass, onOpen }) {
  const [status, setStatus] = useState('loading')
  const prefersReducedMotion = useReducedMotion()

  const aspectStyle = forceAspectClass
    ? undefined
    : { aspectRatio: `${item.width} / ${item.height}` }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.36),
        duration: BRAND_MOTION.durationBase,
        ease: BRAND_MOTION.easeLuxury,
      }}
      className={forceAspectClass ? 'h-full' : 'break-inside-avoid'}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${item.title} (${item.categoryLabel}) in fullscreen lightbox`}
        style={aspectStyle}
        className={`group relative block w-full overflow-hidden rounded-xl border border-gold/20 bg-surface text-left shadow-[0_18px_42px_-18px_rgba(0,0,0,0.78)] transition-colors duration-300 hover:border-gold-light/55 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light ${
          forceAspectClass ?? ''
        }`}
      >
        {status === 'loading' ? (
          <div aria-hidden="true" className="absolute inset-0 bg-espresso/65 animate-pulse" />
        ) : null}

        {status === 'error' ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-5 text-center bg-espresso/40">
            <BrandLogo variant="emblem" size="sm" />
            <ImageOff className="h-4 w-4 text-gold/70" />
            <span className="font-sans text-xs text-cream-muted">{item.title}</span>
          </div>
        ) : (
          <OptimizedImage
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            showFallback={false}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        )}

        {/* Cinematic Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,13,10,0.08)_0%,rgba(16,13,10,0.18)_45%,rgba(16,13,10,0.9)_100%)] opacity-85 sm:opacity-75 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top-Right Expand Cue */}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-canvas/75 text-gold-light opacity-85 sm:opacity-0 sm:translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>

        {/* Bottom Caption Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 space-y-1.5">
          <Badge variant="gold" className="bg-canvas/75 backdrop-blur-xs border-gold/35 text-[10px]">
            {item.categoryLabel}
          </Badge>
          <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-cream group-hover:text-gold-light transition-colors duration-300">
            {item.title}
          </p>
        </div>
      </button>
    </motion.div>
  )
}

/**
 * Interactive editorial restaurant photo gallery (#gallery) with category filters,
 * responsive masonry/grid layout, and fullscreen keyboard-accessible lightbox.
 */
export function GallerySection() {
  const [activeCategoryId, setActiveCategoryId] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [hasOpenedLightbox, setHasOpenedLightbox] = useState(false)
  const filterRefs = useRef({})
  const lastTriggerRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  const categoryCounts = useMemo(() => {
    const counts = { all: GALLERY_ITEMS.length }
    for (const item of GALLERY_ITEMS) {
      counts[item.category] = (counts[item.category] ?? 0) + 1
    }
    return counts
  }, [])

  const filteredItems = useMemo(() => {
    if (activeCategoryId === 'all') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === activeCategoryId)
  }, [activeCategoryId])

  const handleOpenLightbox = (index, triggerEl) => {
    lastTriggerRef.current = triggerEl
    setHasOpenedLightbox(true)
    setLightboxIndex(index)
  }

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null)
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus?.()
    })
  }, [])

  const handleNavigateLightbox = useCallback(
    (delta) => {
      setLightboxIndex((prev) => {
        if (prev === null || !filteredItems.length) return prev
        return (prev + delta + filteredItems.length) % filteredItems.length
      })
    },
    [filteredItems.length],
  )

  const focusAndSelectFilter = (index) => {
    const wrapped = (index + GALLERY_CATEGORIES.length) % GALLERY_CATEGORIES.length
    const target = GALLERY_CATEGORIES[wrapped]
    setActiveCategoryId(target.id)
    setLightboxIndex(null)
    filterRefs.current[target.id]?.focus()
  }

  const handleFilterKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusAndSelectFilter(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusAndSelectFilter(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusAndSelectFilter(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusAndSelectFilter(GALLERY_CATEGORIES.length - 1)
    }
  }

  const useCompactGrid = filteredItems.length <= 4

  return (
    <section
      id="gallery"
      aria-label="The Experience — Moments at The Jeep Cafe"
      className="relative py-24 sm:py-32 scroll-mt-20 bg-canvas overflow-hidden"
    >
      {/* Subtle Ambient Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_18%,rgba(51,35,25,0.28)_0%,transparent_70%)]"
      />

      <Container className="relative z-10 space-y-12 sm:space-y-14">
        <Divider ornament />

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
        >
          <SectionHeading
            align="center"
            eyebrow={GALLERY_SECTION_CONTENT.eyebrow}
            title={GALLERY_SECTION_CONTENT.headline}
            subtitle={GALLERY_SECTION_CONTENT.description}
          />
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Gallery photo categories"
            className="jc-no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-gold/25 bg-surface/90 p-1.5 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.85)]"
          >
            {GALLERY_CATEGORIES.map((category, index) => {
              const isActive = category.id === activeCategoryId
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    filterRefs.current[category.id] = el
                  }}
                  type="button"
                  role="tab"
                  id={`gallery-tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls="gallery-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => {
                    setActiveCategoryId(category.id)
                    setLightboxIndex(null)
                  }}
                  onKeyDown={(event) => handleFilterKeyDown(event, index)}
                  className={`relative shrink-0 inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 font-sans text-xs sm:text-sm font-medium tracking-[0.07em] uppercase transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 ${
                    isActive ? 'text-canvas' : 'text-cream/80 hover:text-gold-light'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="gallery-active-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-gold shadow-[0_8px_24px_-8px_rgba(201,166,107,0.55)]"
                    />
                  ) : null}

                  <span className="relative z-10 whitespace-nowrap">{category.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isActive ? 'bg-canvas/15 text-canvas' : 'bg-espresso text-gold-light/90'
                    }`}
                  >
                    {categoryCounts[category.id] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Filtered Editorial Masonry / Balanced Grid */}
        <div
          id="gallery-panel"
          role="tabpanel"
          aria-labelledby={`gallery-tab-${activeCategoryId}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategoryId}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: BRAND_MOTION.durationBase,
                ease: BRAND_MOTION.easeLuxury,
              }}
              className={
                useCompactGrid
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
                  : 'columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5'
              }
            >
              {filteredItems.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={idx}
                  forceAspectClass={useCompactGrid ? 'aspect-[4/5]' : undefined}
                  onOpen={(event) => handleOpenLightbox(idx, event.currentTarget)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {hasOpenedLightbox ? (
        <Suspense fallback={null}>
          <GalleryLightbox
            items={filteredItems}
            activeIndex={lightboxIndex}
            onClose={handleCloseLightbox}
            onNavigate={handleNavigateLightbox}
          />
        </Suspense>
      ) : null}
    </section>
  )
}
