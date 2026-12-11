import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { BrandLogo } from '../brand/BrandLogo'
import { Badge } from '../ui/Badge'
import { OptimizedImage } from '../ui/OptimizedImage'

/**
 * Fullscreen dark lightbox modal with keyboard navigation (Escape, ArrowLeft, ArrowRight),
 * body scroll lock, image loading/error states, and minimal gold controls.
 */
export function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
  const currentItem = isOpen ? items[activeIndex] : null
  const prefersReducedMotion = useReducedMotion()

  const [imgState, setImgState] = useState({ src: '', status: 'loading' })

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, onNavigate])

  const imageStatus =
    currentItem && imgState.src === currentItem.src ? imgState.status : 'loading'

  return (
    <AnimatePresence>
      {isOpen && currentItem ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${currentItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: BRAND_MOTION.durationFast, ease: BRAND_MOTION.easeLuxury }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas/95 backdrop-blur-xl p-4 sm:p-6 lg:p-8"
        >
          {/* Top Lightbox Header */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex items-center justify-between gap-4 border-b border-gold/15 pb-4"
          >
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <Badge variant="gold">{currentItem.categoryLabel}</Badge>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-cream truncate">
                {currentItem.title}
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                aria-live="polite"
                className="font-sans text-xs font-medium tracking-[0.18em] tabular-nums text-gold-light"
              >
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close image lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-surface/90 text-cream hover:border-gold-light hover:text-gold-light transition-colors duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage with Flanking Gold Controls */}
          <div className="relative flex-1 flex items-center justify-center gap-4 my-4 min-h-0">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onNavigate(-1)
              }}
              aria-label="Previous photograph"
              className="hidden md:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-surface/80 text-gold-light hover:border-gold-light hover:bg-espresso transition-colors duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-full max-w-4xl items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: BRAND_MOTION.durationFast,
                    ease: BRAND_MOTION.easeLuxury,
                  }}
                  className="relative overflow-hidden rounded-xl border border-gold/25 bg-surface shadow-[0_28px_72px_-16px_rgba(0,0,0,0.95)]"
                >
                  {imageStatus === 'loading' ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-espresso/60 animate-pulse"
                    />
                  ) : null}

                  {imageStatus === 'error' ? (
                    <div className="flex h-64 w-72 sm:h-80 sm:w-96 flex-col items-center justify-center gap-3 p-6 text-center">
                      <BrandLogo variant="emblem" size="md" />
                      <ImageOff className="h-5 w-5 text-gold/70" />
                      <p className="font-sans text-xs text-cream-muted">
                        Photograph could not be loaded.
                      </p>
                    </div>
                  ) : (
                    <OptimizedImage
                      src={currentItem.src}
                      alt={currentItem.alt}
                      width={currentItem.width}
                      height={currentItem.height}
                      sizes="(max-width: 768px) 88vw, 70vw"
                      priority
                      showFallback={false}
                      onLoad={() => setImgState({ src: currentItem.src, status: 'loaded' })}
                      onError={() => setImgState({ src: currentItem.src, status: 'error' })}
                      className="flex items-center justify-center"
                      imgClassName="max-h-[68vh] sm:max-h-[72vh] w-auto max-w-[88vw] md:max-w-[70vw] object-contain"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                onNavigate(1)
              }}
              aria-label="Next photograph"
              className="hidden md:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-surface/80 text-gold-light hover:border-gold-light hover:bg-espresso transition-colors duration-250 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption + Mobile Navigation Bar */}
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gold/15 pt-4"
          >
            <p className="font-sans text-xs sm:text-sm text-cream-muted text-center sm:text-left max-w-2xl">
              {currentItem.caption}
            </p>

            <div className="flex items-center gap-3 shrink-0">
              <div className="flex md:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate(-1)}
                  aria-label="Previous photograph"
                  className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full border border-gold/30 bg-surface text-xs uppercase tracking-[0.14em] text-gold-light hover:border-gold-light cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(1)}
                  aria-label="Next photograph"
                  className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full border border-gold/30 bg-surface text-xs uppercase tracking-[0.14em] text-gold-light hover:border-gold-light cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <span className="hidden md:inline font-sans text-[11px] uppercase tracking-[0.18em] text-cream-muted">
                Use ← / → keys · Esc to close
              </span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
