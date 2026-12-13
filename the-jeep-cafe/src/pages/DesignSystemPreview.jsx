import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Compass, MapPin, Sparkles, Utensils } from 'lucide-react'
import {
  Badge,
  BrandLogo,
  Button,
  Card,
  Container,
  Divider,
  SectionHeading,
} from '../components'
import {
  BRAND_COLORS,
  BRAND_MOTION,
  BRAND_SURFACES,
  BRAND_TYPOGRAPHY,
  LOGO_ASSETS,
} from '../data/designTokens'

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury },
}

const SURFACE_TESTS = [
  { label: 'Canvas #100D0A', bgClass: 'bg-canvas', borderClass: 'border-gold/20' },
  { label: 'Surface #21170F', bgClass: 'bg-surface', borderClass: 'border-gold/25' },
  { label: 'Espresso #332319', bgClass: 'bg-espresso', borderClass: 'border-gold/30' },
]

/**
 * Brand Identity & Design System Showcase for THE JEEP CAFE.
 * Displays the authentic extracted logo variants, typography, palette, and UI components
 * prior to building full restaurant pages.
 */
export function DesignSystemPreview() {
  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Design System — THE JEEP CAFE'

    const robotsMeta = document.querySelector('meta[name="robots"]')
    const prevRobots = robotsMeta?.getAttribute('content') ?? null
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow')
    }

    return () => {
      document.title = prevTitle
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-canvas jc-canvas-ambient text-cream">
      {/* Compact Header Specimen */}
      <header className="sticky top-0 z-30 border-b border-gold/15 bg-canvas/85 backdrop-blur-md">
        <Container className="flex h-20 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <BrandLogo variant="main" size="sm" to="/" />
            </div>
            <div className="md:hidden">
              <BrandLogo variant="mobile" size="sm" to="/" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="gold">
              <MapPin className="h-3 w-3" />
              Balangoda, Sri Lanka
            </Badge>
            <Badge variant="outline" className="hidden sm:inline-flex">
              Design System v1.0
            </Badge>
          </div>
        </Container>
      </header>

      <main className="py-14 sm:py-20 space-y-20 sm:space-y-24">
        {/* Intro Hero Block */}
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: BRAND_MOTION.durationSlow, ease: BRAND_MOTION.easeLuxury }}
            className="max-w-3xl space-y-6"
          >
            <Badge variant="gold">
              <Sparkles className="h-3 w-3" />
              Official Brand Identity &amp; Design System
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-tight text-cream">
              Authentic Heritage, <span className="text-gold-light italic font-normal">Refined</span>{' '}
              for Digital Craft
            </h1>
            <p className="font-sans text-base sm:text-lg leading-relaxed text-cream-muted max-w-2xl">
              Foundational brand identity, authentic shop-front logo extraction, typography, color
              tokens, and reusable UI primitives for <strong className="text-cream font-medium">THE JEEP CAFE</strong>{' '}
              in Balangoda, Sri Lanka.
            </p>
          </motion.div>
        </Container>

        <Container>
          <Divider ornament />
        </Container>

        {/* 1. Authentic Logo Implementation */}
        <Container>
          <motion.section {...fadeUp} className="space-y-10">
            <SectionHeading
              eyebrow="01 · Brand Identity"
              title="Authentic Shop-Front Logo Implementation"
              subtitle="Extracted directly from the original signboard master (media_1797008196768_5d870011.png) and cross-verified against the physical storefront photograph. Zero redrawing, recoloring, or letterform changes."
            />

            {/* Source Verification Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold">
                    Physical Reference
                  </span>
                  <Badge variant="espresso">Shop-Front Photo</Badge>
                </div>
                <div className="overflow-hidden rounded-lg border border-gold/20 bg-canvas aspect-[4/3]">
                  <img
                    src={LOGO_ASSETS.signboardReference.closeup}
                    alt="Physical shop-front signboard of THE JEEP cafe"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="font-sans text-xs leading-relaxed text-cream-muted">
                  Physical signage featuring the 7-slot Jeep front grille, uppercase serif{' '}
                  <span className="text-cream">THE JEEP</span>, cursive{' '}
                  <span className="text-cream">cafe</span>, and flanking horizontal bars in warm
                  cream on dark corrugated cladding.
                </p>
              </Card>

              <Card className="lg:col-span-7 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-gold">
                    Extracted Master &amp; Surface Contrast
                  </span>
                  <Badge variant="gold">{LOGO_ASSETS.original.dimensions}</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                  {SURFACE_TESTS.map((surface) => (
                    <div
                      key={surface.label}
                      className={`flex flex-col items-center justify-between rounded-lg border ${surface.borderClass} ${surface.bgClass} p-5 min-h-[168px]`}
                    >
                      <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-cream-muted">
                        {surface.label}
                      </span>
                      <BrandLogo variant="main" size="md" />
                      <span className="inline-flex items-center gap-1 font-sans text-[11px] text-gold">
                        <Check className="h-3 w-3" /> Alpha Verified
                      </span>
                    </div>
                  ))}
                </div>

                <p className="font-sans text-xs leading-relaxed text-cream-muted">
                  Pure black backdrop removed via edge-preserving alpha extraction from{' '}
                  <code className="text-gold-light">the-jeep-cafe-logo-original.png</code>,
                  preserving the exact warm ivory lettering (<code className="text-cream">#FDEFD9</code>)
                  across all dark surfaces.
                </p>
              </Card>
            </div>

            {/* 4 Required Logo Implementations */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              <Card className="flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-cream">
                    Main Website Logo
                  </span>
                  <Badge variant="outline">Desktop Nav</Badge>
                </div>
                <div className="flex h-36 items-center justify-center rounded-lg border border-gold/18 bg-canvas p-5">
                  <BrandLogo variant="main" size="lg" />
                </div>
                <p className="font-sans text-xs text-cream-muted leading-relaxed">
                  {LOGO_ASSETS.main.description} ({LOGO_ASSETS.main.dimensions})
                </p>
              </Card>

              <Card className="flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-cream">
                    Footer Logo
                  </span>
                  <Badge variant="outline">Footer Anchor</Badge>
                </div>
                <div className="flex h-36 items-center justify-center rounded-lg border border-gold/18 bg-surface p-4">
                  <BrandLogo variant="footer" size="lg" />
                </div>
                <p className="font-sans text-xs text-cream-muted leading-relaxed">
                  {LOGO_ASSETS.footer.description} ({LOGO_ASSETS.footer.dimensions})
                </p>
              </Card>

              <Card className="flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-cream">
                    Mobile Logo
                  </span>
                  <Badge variant="outline">Compact Header</Badge>
                </div>
                <div className="flex h-36 items-center justify-center rounded-lg border border-gold/18 bg-canvas px-5">
                  <BrandLogo variant="mobile" size="lg" />
                </div>
                <p className="font-sans text-xs text-cream-muted leading-relaxed">
                  {LOGO_ASSETS.mobile.description} ({LOGO_ASSETS.mobile.dimensions})
                </p>
              </Card>

              <Card className="flex flex-col justify-between gap-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xl font-semibold text-cream">
                    Favicon &amp; Emblem
                  </span>
                  <Badge variant="gold">Original Crop</Badge>
                </div>
                <div className="flex h-36 items-center justify-center gap-6 rounded-lg border border-gold/18 bg-surface px-5">
                  <div className="flex flex-col items-center gap-2">
                    <img
                      src={LOGO_ASSETS.favicon.appleTouchSrc}
                      alt="THE JEEP CAFE Favicon Tile"
                      className="h-14 w-14 rounded-xl shadow-md"
                    />
                    <span className="font-sans text-[10px] uppercase tracking-wider text-cream-muted">
                      Tile 64px / 180px
                    </span>
                  </div>
                  <div className="h-12 w-px bg-gold/20" />
                  <div className="flex flex-col items-center gap-2">
                    <BrandLogo variant="emblem" size="lg" />
                    <span className="font-sans text-[10px] uppercase tracking-wider text-cream-muted">
                      Emblem Crop
                    </span>
                  </div>
                </div>
                <p className="font-sans text-xs text-cream-muted leading-relaxed">
                  {LOGO_ASSETS.favicon.description}
                </p>
              </Card>
            </div>
          </motion.section>
        </Container>

        {/* 2. Color System & Gradients */}
        <Container>
          <motion.section {...fadeUp} className="space-y-10">
            <SectionHeading
              eyebrow="02 · Color Tokens"
              title="Palette, Surfaces & Fine Hairlines"
              subtitle="Warm obsidian and roasted mahogany surfaces anchored by restrained gold highlights and editorial warm cream typography."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BRAND_COLORS.map((color) => (
                <Card key={color.id} padding="sm" interactive className="space-y-4">
                  <div
                    className="h-24 w-full rounded-lg border border-cream/12 shadow-inner flex items-end justify-between p-3"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span
                      className={`rounded-md px-2.5 py-1 font-sans text-xs font-medium tracking-wider ${
                        ['gold', 'gold-light', 'cream'].includes(color.id)
                          ? 'bg-canvas/85 text-cream'
                          : 'bg-canvas/75 text-gold-light'
                      }`}
                    >
                      {color.hex}
                    </span>
                    <span
                      className={`font-sans text-[11px] font-medium ${
                        ['gold', 'gold-light', 'cream'].includes(color.id)
                          ? 'text-canvas'
                          : 'text-cream/75'
                      }`}
                    >
                      {color.token}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-cream">
                        {color.name}
                      </h3>
                      <code className="font-sans text-[11px] text-gold">{color.tailwindClass}</code>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-cream-muted">
                      {color.role}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {BRAND_SURFACES.gradients.map((gradient) => (
                <Card key={gradient.name} padding="sm" className="space-y-3">
                  <div
                    className="h-16 w-full rounded-lg border border-gold/20"
                    style={{ background: gradient.value }}
                  />
                  <div>
                    <h4 className="font-display text-lg font-medium text-cream">{gradient.name}</h4>
                    <p className="font-sans text-xs text-cream-muted">{gradient.usage}</p>
                  </div>
                </Card>
              ))}
            </div>
          </motion.section>
        </Container>

        {/* 3. Typography Hierarchy */}
        <Container>
          <motion.section {...fadeUp} className="space-y-10">
            <SectionHeading
              eyebrow="03 · Typography"
              title="Cormorant Garamond & DM Sans"
              subtitle="High-contrast editorial serif headings paired with clean geometric sans-serif copy for crisp menu legibility across desktop and mobile."
            />

            <Card padding="lg" className="space-y-8">
              {BRAND_TYPOGRAPHY.scale.map((item, idx) => (
                <div key={item.label} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-gold">
                      {item.label}
                    </span>
                    <span className="font-sans text-xs text-cream-muted">{item.spec}</span>
                  </div>
                  <p className={item.className}>{item.sample}</p>
                  {idx < BRAND_TYPOGRAPHY.scale.length - 1 ? (
                    <Divider className="pt-2 opacity-60" />
                  ) : null}
                </div>
              ))}
            </Card>
          </motion.section>
        </Container>

        {/* 4. Interactive Components */}
        <Container>
          <motion.section {...fadeUp} className="space-y-10">
            <SectionHeading
              eyebrow="04 · Reusable Components"
              title="Buttons, Cards, Badges & Section Architecture"
              subtitle="Consistent tactile primitives built with Tailwind v4 tokens, Lucide icons, and Framer Motion transitions."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-7 space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl font-semibold text-cream">Button Hierarchy</h3>
                  <p className="font-sans text-xs text-cream-muted">
                    Smooth elevation, subtle gold highlights, accessible focus rings, and Router link support.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Explore Menu
                  </Button>
                  <Button variant="secondary" leftIcon={<Utensils className="h-4 w-4" />}>
                    Reserve Table
                  </Button>
                  <Button variant="outline" leftIcon={<Compass className="h-4 w-4" />}>
                    Directions
                  </Button>
                  <Button variant="ghost">Our Story</Button>
                </div>

                <Divider />

                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" size="sm">
                    Small CTA
                  </Button>
                  <Button variant="primary" size="md">
                    Medium CTA
                  </Button>
                  <Button variant="primary" size="lg">
                    Large Hero CTA
                  </Button>
                </div>
              </Card>

              <Card variant="elevated" className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="gold">Chef&apos;s Signature</Badge>
                    <Badge variant="espresso">30 Min Serving</Badge>
                    <Badge variant="outline">Balangoda</Badge>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    Card &amp; Ornament Pattern
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-cream-muted">
                    Elevated mahogany surface gradient with a 1px warm gold hairline border, refined
                    spacing, and crisp contrast for menu dishes and venue stories.
                  </p>
                </div>
                <Divider ornament />
                <div className="flex items-center justify-between font-sans text-xs text-cream-muted">
                  <span>Surface · #21170F → #100D0A</span>
                  <span className="text-gold font-medium">LKR 1,450.00</span>
                </div>
              </Card>
            </div>
          </motion.section>
        </Container>
      </main>
    </div>
  )
}
