import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  Bike,
  CakeSlice,
  Car,
  Coffee,
  MapPin,
  MessageSquare,
  ShoppingBag,
  Star,
  Trees,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { OUR_STORY_CONTENT } from '../../data/restaurantData'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Divider } from '../ui/Divider'
import { OptimizedImage } from '../ui/OptimizedImage'
import { SectionHeading } from '../ui/SectionHeading'

const ICON_MAP = {
  Star,
  MessageSquare,
  Wallet,
  MapPin,
  Utensils,
  ShoppingBag,
  Bike,
  Car,
  Coffee,
  CakeSlice,
  Users,
}

/**
 * Counts up smoothly from 0 to target value when entering the viewport.
 */
function AnimatedStatValue({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState((0).toFixed(decimals))

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return undefined

    const controls = animate(0, value, {
      duration: 1.15,
      ease: BRAND_MOTION.easeLuxury,
      onUpdate: (latest) => {
        setDisplay(decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest)))
      },
    })

    return () => controls.stop()
  }, [isInView, value, decimals, prefersReducedMotion])

  const renderedValue = prefersReducedMotion
    ? decimals > 0
      ? value.toFixed(decimals)
      : String(Math.round(value))
    : display

  return (
    <span ref={ref}>
      {renderedValue}
      {suffix}
    </span>
  )
}

/**
 * Editorial storytelling section for THE JEEP CAFE (#our-story) featuring supplied
 * Balangoda photographs, verified ratings, highlights, and 7 guest amenity cards.
 */
export function OurStorySection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="our-story"
      aria-label="Our Story — Made for Good Company"
      className="relative py-24 sm:py-32 scroll-mt-20 bg-canvas overflow-hidden"
    >
      {/* Subtle Mahogany Ambient Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_18%_28%,rgba(51,35,25,0.30)_0%,transparent_70%)]"
      />

      <Container className="relative z-10">
        {/* Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Supplied Restaurant Photography Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: BRAND_MOTION.durationSlow, ease: BRAND_MOTION.easeLuxury }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none sm:pb-12 sm:pr-8">
              {/* Decorative Gold Corner Framing */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -left-3 h-20 w-20 rounded-tl-xl border-t border-l border-gold/40"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute bottom-8 right-5 h-20 w-20 rounded-br-xl border-b border-r border-gold/40"
              />

              {/* Primary Restaurant Atmosphere Photo */}
              <div className="group relative overflow-hidden rounded-2xl border border-gold/25 bg-surface shadow-[0_24px_56px_-18px_rgba(0,0,0,0.88)] aspect-[4/5]">
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 1.07 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 1.1, ease: BRAND_MOTION.easeLuxury }}
                  className="h-full w-full"
                >
                  <OptimizedImage
                    src={OUR_STORY_CONTENT.images.primary.src}
                    alt={OUR_STORY_CONTENT.images.primary.alt}
                    width={OUR_STORY_CONTENT.images.primary.width}
                    height={OUR_STORY_CONTENT.images.primary.height}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </motion.div>

                {/* Cinematic Bottom Vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,13,10,0.28)_0%,transparent_35%,rgba(16,13,10,0.85)_100%)]"
                />

                {/* Top Verified Rating Pill */}
                <div className="absolute top-4 left-4">
                  <Badge variant="gold" className="bg-canvas/80 backdrop-blur-md border-gold/40">
                    <Star className="h-3 w-3 fill-gold text-gold" />
                    4.7 / 5 · 106 Reviews
                  </Badge>
                </div>

                {/* Bottom Scenic Caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-48 flex items-center gap-2 text-xs font-sans text-cream/90">
                  <Trees className="h-3.5 w-3.5 text-gold shrink-0" />
                  <span>{OUR_STORY_CONTENT.images.primary.caption}</span>
                </div>
              </div>

              {/* Secondary Overlapping Interior Lounge & Wall Plaque Photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: 0.22,
                  duration: BRAND_MOTION.durationBase,
                  ease: BRAND_MOTION.easeLuxury,
                }}
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 sm:w-64 md:w-72"
              >
                <div className="group overflow-hidden rounded-xl border border-gold/35 bg-surface p-1.5 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.94)]">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-lg">
                    <OptimizedImage
                      src={OUR_STORY_CONTENT.images.secondary.src}
                      alt={OUR_STORY_CONTENT.images.secondary.alt}
                      width={OUR_STORY_CONTENT.images.secondary.width}
                      height={OUR_STORY_CONTENT.images.secondary.height}
                      sizes="(max-width: 640px) 100vw, 288px"
                      imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-2 left-2.5 font-sans text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      {OUR_STORY_CONTENT.images.secondary.caption}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Verified Highlights */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
            >
              <SectionHeading
                eyebrow={OUR_STORY_CONTENT.eyebrow}
                title={OUR_STORY_CONTENT.headline}
              />
            </motion.div>

            {/* Editorial Lead Introduction */}
            <motion.blockquote
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                delay: 0.1,
                duration: BRAND_MOTION.durationBase,
                ease: BRAND_MOTION.easeLuxury,
              }}
              className="border-l-2 border-gold/60 pl-5 font-display text-xl sm:text-2xl italic leading-snug text-gold-light"
            >
              &ldquo;{OUR_STORY_CONTENT.introduction}&rdquo;
            </motion.blockquote>

            {/* Grounded Story Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                delay: 0.18,
                duration: BRAND_MOTION.durationBase,
                ease: BRAND_MOTION.easeLuxury,
              }}
              className="space-y-4 font-sans text-sm sm:text-base leading-relaxed text-cream-muted"
            >
              {OUR_STORY_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </motion.div>

            <Divider ornament className="py-1" />

            {/* Verified Restaurant Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {OUR_STORY_CONTENT.highlights.map((item, idx) => {
                const Icon = ICON_MAP[item.icon] ?? Star
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{
                      delay: 0.12 + idx * 0.06,
                      duration: BRAND_MOTION.durationBase,
                      ease: BRAND_MOTION.easeLuxury,
                    }}
                  >
                    <Card variant="default" padding="sm" className="h-full flex items-start gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-espresso text-gold-light">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-cream-muted">
                          {item.label}
                        </p>
                        <p className="mt-0.5 font-display text-2xl font-semibold leading-tight text-cream">
                          {typeof item.numericValue === 'number' ? (
                            <AnimatedStatValue
                              value={item.numericValue}
                              decimals={item.decimals}
                              suffix={item.suffix}
                            />
                          ) : (
                            item.displayValue
                          )}
                        </p>
                        {item.subValue ? (
                          <p className="font-sans text-xs text-gold mt-0.5">{item.subValue}</p>
                        ) : null}
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Ornamental Separator */}
        <Divider ornament className="my-16 sm:my-20" />

        {/* Feature Cards Header & 7-Item Amenities Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
          className="text-center max-w-xl mx-auto mb-10 space-y-2.5"
        >
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            Guest Experience &amp; Amenities
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-cream">
            Thoughtful Comforts at Every Table
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center gap-4">
          {OUR_STORY_CONTENT.features.map((feature, idx) => {
            const Icon = ICON_MAP[feature.icon] ?? Utensils
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  delay: idx * 0.055,
                  duration: BRAND_MOTION.durationBase,
                  ease: BRAND_MOTION.easeLuxury,
                }}
                className="lg:w-[calc(25%-0.75rem)]"
              >
                <Card
                  variant="espresso"
                  padding="sm"
                  interactive
                  className="h-full flex items-start gap-3.5 border-gold/18"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-surface text-gold-light">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-display text-xl font-semibold leading-tight text-cream">
                      {feature.title}
                    </h4>
                    <p className="font-sans text-xs leading-relaxed text-cream-muted">
                      {feature.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
