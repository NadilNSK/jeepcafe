import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Compass } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { HERO_CONTENT } from '../../data/restaurantData'
import { scrollToSection } from '../../hooks/useScrollState'
import { BrandLogo } from '../brand/BrandLogo'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'
import { OptimizedImage } from '../ui/OptimizedImage'

/**
 * Full-screen cinematic homepage hero featuring supplied restaurant food photography,
 * dark atmospheric gradient overlay, authentic Jeep grille crest, staggered typography, and CTAs.
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      aria-label="Welcome to THE JEEP CAFE"
      className="relative min-h-[100svh] w-full flex items-center pt-24 pb-24 overflow-hidden bg-canvas"
    >
      {/* Full-Width Background Photograph with Slow Ken Burns Zoom */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.03 }}
        animate={prefersReducedMotion ? undefined : { scale: 1.11 }}
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 22,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
              }
        }
        className="absolute inset-0 will-change-transform bg-espresso"
      >
        <OptimizedImage
          src={HERO_CONTENT.backgroundImage.src}
          alt={HERO_CONTENT.backgroundImage.alt}
          width={HERO_CONTENT.backgroundImage.width}
          height={HERO_CONTENT.backgroundImage.height}
          sizes="100vw"
          priority
          showFallback={false}
          imgClassName="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06] saturate-[1.06]"
        />
      </motion.div>

      {/* Dark Cinematic Multi-Layer Gradient Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(96deg,rgba(16,13,10,0.93)_0%,rgba(16,13,10,0.78)_44%,rgba(16,13,10,0.44)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,13,10,0.68)_0%,rgba(16,13,10,0.14)_36%,rgba(16,13,10,0.72)_84%,#100D0A_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_76%_46%,rgba(201,166,107,0.12)_0%,transparent_65%)]"
      />

      {/* Foreground Editorial Content */}
      <Container className="relative z-10">
        <div className="max-w-2xl space-y-7 sm:space-y-8">
          {/* Authentic Brand Emblem & Location Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.08,
              duration: BRAND_MOTION.durationBase,
              ease: BRAND_MOTION.easeLuxury,
            }}
            className="inline-flex flex-wrap items-center gap-3.5"
          >
            <BrandLogo variant="emblem" size="sm" priority />
            <span className="h-px w-8 bg-gold/55" aria-hidden="true" />
            <span className="font-sans text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-gold-light">
              The Jeep Cafe · {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          {/* Staggered Display Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold leading-[1.03] tracking-tight text-cream">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.22,
                  duration: BRAND_MOTION.durationSlow,
                  ease: BRAND_MOTION.easeLuxury,
                }}
                className="block"
              >
                {HERO_CONTENT.headlineLineOne}
              </motion.span>
            </span>

            <span className="block overflow-hidden mt-1">
              <motion.span
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.36,
                  duration: BRAND_MOTION.durationSlow,
                  ease: BRAND_MOTION.easeLuxury,
                }}
                className="block"
              >
                <span className="text-gold-light italic font-normal">
                  {HERO_CONTENT.headlineLineTwoPrefix}
                </span>{' '}
                {HERO_CONTENT.headlineLineTwoSuffix}
              </motion.span>
            </span>
          </h1>

          {/* Subtitle Fade-Up */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.52,
              duration: BRAND_MOTION.durationBase,
              ease: BRAND_MOTION.easeLuxury,
            }}
            className="font-sans text-base sm:text-lg lg:text-[1.15rem] leading-relaxed text-cream/85 max-w-xl"
          >
            {HERO_CONTENT.description}
          </motion.p>

          {/* CTA Buttons Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.66,
              duration: BRAND_MOTION.durationBase,
              ease: BRAND_MOTION.easeLuxury,
            }}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 pt-1"
          >
            <Button
              variant="primary"
              size="lg"
              href={`#${HERO_CONTENT.primaryCta.targetId}`}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(HERO_CONTENT.primaryCta.targetId, 76)
              }}
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              {HERO_CONTENT.primaryCta.label}
            </Button>

            <Button
              variant="outline"
              size="lg"
              href={`#${HERO_CONTENT.secondaryCta.targetId}`}
              onClick={(event) => {
                event.preventDefault()
                scrollToSection(HERO_CONTENT.secondaryCta.targetId, 76)
              }}
              leftIcon={<Compass className="h-4 w-4" />}
              className="w-full sm:w-auto bg-canvas/35 backdrop-blur-xs"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </Container>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#our-story"
        onClick={(event) => {
          event.preventDefault()
          scrollToSection('our-story', 76)
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: BRAND_MOTION.durationSlow }}
        aria-label="Scroll down to Our Story"
        className="group absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 text-cream-muted hover:text-gold-light transition-colors duration-300 focus-visible:outline-none focus-visible:text-gold-light"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-gold/30 bg-surface/55 group-hover:border-gold-light/65 transition-colors"
        >
          <ChevronDown className="h-3.5 w-3.5 text-gold-light" />
        </motion.span>
      </motion.a>
    </section>
  )
}
