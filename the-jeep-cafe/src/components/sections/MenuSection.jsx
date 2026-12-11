import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, Clock, Flame, Soup, UtensilsCrossed } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { formatLkrPrice, MENU_CATEGORIES, MENU_SECTION_CONTENT } from '../../data/menuData'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Divider } from '../ui/Divider'
import { OptimizedImage } from '../ui/OptimizedImage'
import { SectionHeading } from '../ui/SectionHeading'

const CATEGORY_ICON_MAP = {
  Flame,
  Soup,
  UtensilsCrossed,
  Clock,
}

/**
 * Interactive restaurant menu section (#menu) featuring accessible keyboard category tabs,
 * smooth Framer Motion transitions, LKR pricing, verified price flags, and supplied imagery.
 */
export function MenuSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(MENU_CATEGORIES[0].id)
  const tabRefs = useRef({})
  const prefersReducedMotion = useReducedMotion()

  const activeIndex = MENU_CATEGORIES.findIndex((cat) => cat.id === activeCategoryId)
  const activeCategory = MENU_CATEGORIES[activeIndex] ?? MENU_CATEGORIES[0]

  const focusAndActivateTab = (index) => {
    const wrappedIndex = (index + MENU_CATEGORIES.length) % MENU_CATEGORIES.length
    const targetCategory = MENU_CATEGORIES[wrappedIndex]
    setActiveCategoryId(targetCategory.id)
    tabRefs.current[targetCategory.id]?.focus()
  }

  const handleTabKeyDown = (event, index) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusAndActivateTab(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusAndActivateTab(index - 1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusAndActivateTab(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusAndActivateTab(MENU_CATEGORIES.length - 1)
    }
  }

  return (
    <section
      id="menu"
      aria-label="Our Menu — Discover Our Flavours"
      className="relative py-24 sm:py-32 scroll-mt-20 bg-canvas overflow-hidden"
    >
      {/* Subtle Mahogany Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_80%_25%,rgba(51,35,25,0.34)_0%,transparent_70%)]"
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
            eyebrow={MENU_SECTION_CONTENT.eyebrow}
            title={MENU_SECTION_CONTENT.headline}
            subtitle={MENU_SECTION_CONTENT.description}
          />
        </motion.div>

        {/* Interactive Category Tabs (Keyboard-Accessible, Horizontally Scrollable on Mobile) */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="jc-no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-gold/25 bg-surface/90 p-1.5 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.85)]"
          >
            {MENU_CATEGORIES.map((category, index) => {
              const isActive = category.id === activeCategory.id
              const Icon = CATEGORY_ICON_MAP[category.icon] ?? UtensilsCrossed

              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[category.id] = el
                  }}
                  type="button"
                  role="tab"
                  id={`menu-tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls={`menu-panel-${category.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveCategoryId(category.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`relative shrink-0 inline-flex items-center gap-2 rounded-full px-4 sm:px-6 py-2.5 font-sans text-xs sm:text-sm font-medium tracking-[0.08em] uppercase transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light/70 ${
                    isActive ? 'text-canvas' : 'text-cream/80 hover:text-gold-light'
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="menu-active-tab-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-gold shadow-[0_8px_24px_-8px_rgba(201,166,107,0.55)]"
                    />
                  ) : null}

                  <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                  <span className="relative z-10 whitespace-nowrap">{category.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      isActive ? 'bg-canvas/15 text-canvas' : 'bg-espresso text-gold-light/90'
                    }`}
                  >
                    {category.items.length}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Category Panel: Editorial Photography + Menu List */}
        <div
          role="tabpanel"
          id={`menu-panel-${activeCategory.id}`}
          aria-labelledby={`menu-tab-${activeCategory.id}`}
          tabIndex={0}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start focus-visible:outline-none"
        >
          {/* Left Column: Supplied Food & Dining Photography */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <Card variant="elevated" padding="none" className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: BRAND_MOTION.durationBase,
                    ease: BRAND_MOTION.easeLuxury,
                  }}
                  className="group relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] overflow-hidden bg-espresso"
                >
                  <OptimizedImage
                    src={activeCategory.featuredImage.src}
                    alt={activeCategory.featuredImage.alt}
                    width={activeCategory.featuredImage.width}
                    height={activeCategory.featuredImage.height}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,13,10,0.22)_0%,transparent_40%,rgba(16,13,10,0.92)_100%)]"
                  />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <Badge variant="gold" className="bg-canvas/85 backdrop-blur-md border-gold/40">
                      {activeCategory.label}
                    </Badge>
                    {activeCategory.servingNote ? (
                      <Badge
                        variant="espresso"
                        className="bg-canvas/85 backdrop-blur-md border-gold/30 text-gold-light"
                      >
                        <Clock className="h-3 w-3 text-gold" />
                        30 Min Prep
                      </Badge>
                    ) : null}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <p className="font-display text-2xl font-semibold text-cream">
                      {activeCategory.label}
                    </p>
                    <p className="font-sans text-xs leading-relaxed text-cream/85">
                      {activeCategory.featuredImage.caption}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Supporting Atmosphere / Plate Strip */}
              <div className="grid grid-cols-2 gap-2.5 p-2.5 bg-surface/90 border-t border-gold/15">
                {activeCategory.supportingImages.map((img) => (
                  <div
                    key={img.src}
                    className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-gold/15 bg-canvas"
                  >
                    <OptimizedImage
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(max-width: 1024px) 50vw, 20vw"
                      imgClassName="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent"
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Luxury Menu Ledger */}
          <div className="lg:col-span-7">
            <Card variant="default" padding="lg" className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
                    {activeCategory.eyebrow}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-cream">
                    {activeCategory.label}
                  </h3>
                  <p className="font-sans text-sm text-cream-muted">{activeCategory.summary}</p>
                </div>

                {activeCategory.servingNote ? (
                  <Badge variant="gold">
                    <Clock className="h-3.5 w-3.5" />
                    30 Min Serving Time
                  </Badge>
                ) : (
                  <Badge variant="outline">{activeCategory.items.length} Items</Badge>
                )}
              </div>

              <Divider ornament />

              <AnimatePresence mode="wait">
                <motion.ul
                  key={activeCategory.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: BRAND_MOTION.durationBase,
                    ease: BRAND_MOTION.easeLuxury,
                  }}
                  className="space-y-2"
                >
                  {activeCategory.items.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: prefersReducedMotion ? 0 : idx * 0.04,
                        duration: BRAND_MOTION.durationFast,
                        ease: BRAND_MOTION.easeLuxury,
                      }}
                      className="group rounded-lg border border-transparent px-3 sm:px-4 py-3.5 hover:border-gold/25 hover:bg-espresso/55 transition-colors duration-300"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3 min-w-0">
                          <span className="font-sans text-xs font-medium tabular-nums text-gold/65 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-xl sm:text-2xl font-medium text-cream group-hover:text-gold-light transition-colors duration-300">
                            {item.name}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className="hidden sm:block flex-1 border-b border-dotted border-gold/25 mx-2 mb-1.5"
                        />

                        <span className="font-sans text-sm sm:text-base font-semibold tabular-nums text-gold-light whitespace-nowrap shrink-0">
                          {formatLkrPrice(item.price)}
                        </span>
                      </div>

                      {item.servingTime ? (
                        <p className="mt-1 pl-7 inline-flex items-center gap-1.5 font-sans text-xs text-cream-muted">
                          <Clock className="h-3 w-3 text-gold shrink-0" />
                          <span>{item.servingTime}</span>
                        </p>
                      ) : null}

                      {item.needsPriceConfirmation ? (
                        <p className="mt-1.5 pl-7 inline-flex items-start gap-1.5 font-sans text-xs text-gold-light/90">
                          <AlertCircle className="h-3.5 w-3.5 text-gold shrink-0 mt-0.5" />
                          <span>{item.priceFlagNote}</span>
                        </p>
                      ) : null}
                    </motion.li>
                  ))}
                </motion.ul>
              </AnimatePresence>

              <Divider />

              <p className="font-sans text-xs leading-relaxed text-cream-muted">
                {MENU_SECTION_CONTENT.priceDisclaimer}
              </p>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  )
}
