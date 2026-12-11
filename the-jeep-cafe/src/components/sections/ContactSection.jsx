import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Bike,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Star,
  Utensils,
  Wallet,
} from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { CONTACT_INFO, CONTACT_SECTION_CONTENT } from '../../data/restaurantData'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Container } from '../ui/Container'
import { Divider } from '../ui/Divider'
import { OptimizedImage } from '../ui/OptimizedImage'
import { SectionHeading } from '../ui/SectionHeading'

const SERVICE_ICONS = {
  'Dine-in': Utensils,
  Takeaway: ShoppingBag,
  Delivery: Bike,
}

/**
 * Contact & Location section (#contact) displaying verified Balangoda address,
 * working telephone and Google Maps links, service options, and embedded map card.
 */
export function ContactSection() {
  const [mapState, setMapState] = useState('loading')
  const prefersReducedMotion = useReducedMotion()

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-50px' },
        transition: { duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury },
      }

  return (
    <section
      id="contact"
      aria-label="Come Find Us — Your Table Is Waiting"
      className="relative py-24 sm:py-32 scroll-mt-20 bg-canvas overflow-hidden"
    >
      {/* Subtle Ambient Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_25%_65%,rgba(51,35,25,0.34)_0%,transparent_72%)]"
      />

      <Container className="relative z-10 space-y-12 sm:space-y-14">
        <Divider ornament />

        <motion.div {...revealProps}>
          <SectionHeading
            align="center"
            eyebrow={CONTACT_SECTION_CONTENT.eyebrow}
            title={CONTACT_SECTION_CONTENT.headline}
            subtitle={CONTACT_SECTION_CONTENT.description}
          />
        </motion.div>

        {/* Two-Column Editorial Split: Contact Details + Map Location Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Restaurant Contact & Info */}
          <motion.div {...revealProps} className="lg:col-span-6">
            <Card
              variant="default"
              padding="lg"
              className="h-full flex flex-col justify-between space-y-7"
            >
              <div className="space-y-6">
                {/* Venue Header + Rating */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
                      Visit Us
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-cream">
                      {CONTACT_INFO.restaurantName}
                    </h3>
                  </div>

                  <Badge variant="gold">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    {CONTACT_INFO.rating} ({CONTACT_INFO.reviewsCount} reviews)
                  </Badge>
                </div>

                <Divider />

                {/* Verified Details List */}
                <div className="space-y-5">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-espresso text-gold-light">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
                        Address
                      </p>
                      <p className="font-sans text-sm sm:text-base leading-relaxed text-cream">
                        {CONTACT_INFO.addressLine1}
                        <br />
                        {CONTACT_INFO.addressLine2}
                      </p>
                      <p className="font-sans text-xs text-cream-muted">
                        Google Maps Plus Code:{' '}
                        <span className="text-gold-light font-medium">
                          {CONTACT_INFO.plusCode}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Telephone */}
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-espresso text-gold-light">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-gold">
                        Telephone
                      </p>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="inline-block font-display text-2xl sm:text-3xl font-semibold tracking-wide text-cream hover:text-gold-light transition-colors duration-300 focus-visible:outline-none focus-visible:text-gold-light"
                      >
                        {CONTACT_INFO.phoneDisplay}
                      </a>
                      <p className="font-sans text-xs text-cream-muted">
                        International: {CONTACT_INFO.phoneInternational}
                      </p>
                    </div>
                  </div>

                  {/* Closing Time & Average Price */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div className="flex items-start gap-3.5 rounded-lg border border-gold/15 bg-surface/65 p-3.5">
                      <Clock className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-cream-muted">
                          Hours
                        </p>
                        <p className="font-sans text-sm font-medium text-cream mt-0.5">
                          {CONTACT_INFO.closingTime}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 rounded-lg border border-gold/15 bg-surface/65 p-3.5">
                      <Wallet className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-cream-muted">
                          Average Price
                        </p>
                        <p className="font-sans text-sm font-medium text-cream mt-0.5">
                          {CONTACT_INFO.averagePrice}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Options */}
                <div className="space-y-2.5 pt-1">
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-cream-muted">
                    Service Options
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_INFO.serviceOptions.map((option) => {
                      const Icon = SERVICE_ICONS[option] ?? Utensils
                      return (
                        <Badge key={option} variant="espresso">
                          <Icon className="h-3 w-3 text-gold" />
                          {option}
                        </Badge>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-5 pt-2">
                <Divider />
                <div className="flex flex-col sm:flex-row gap-3.5">
                  <Button
                    variant="primary"
                    size="lg"
                    href={CONTACT_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    leftIcon={<Navigation className="h-4 w-4" />}
                    rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                    className="w-full sm:w-auto flex-1"
                  >
                    Get Directions
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    href={CONTACT_INFO.phoneHref}
                    leftIcon={<Phone className="h-4 w-4" />}
                    className="w-full sm:w-auto flex-1"
                  >
                    Call the Cafe
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Google Maps Location Card */}
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 22 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, margin: '-50px' },
                  transition: {
                    delay: 0.1,
                    duration: BRAND_MOTION.durationSlow,
                    ease: BRAND_MOTION.easeLuxury,
                  },
                })}
            className="lg:col-span-6"
          >
            <Card
              variant="elevated"
              padding="none"
              className="h-full flex flex-col overflow-hidden"
            >
              {/* Map Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/18 bg-surface/95 px-5 py-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <MapPin className="h-4 w-4 text-gold shrink-0" />
                  <span className="font-display text-xl font-semibold text-cream truncate">
                    {CONTACT_INFO.restaurantName}
                  </span>
                </div>

                <Badge variant="outline" className="text-[10px]">
                  {CONTACT_INFO.plusCode}
                </Badge>
              </div>

              {/* Map Viewport with Storefront Fallback Backdrop */}
              <div className="relative min-h-[300px] sm:min-h-[380px] flex-1 bg-espresso overflow-hidden">
                {/* Fallback Location Preview (visible during load or if iframe is blocked) */}
                <div
                  aria-hidden={mapState === 'loaded'}
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                >
                  <OptimizedImage
                    src={CONTACT_INFO.fallbackPreviewImage.src}
                    alt={CONTACT_INFO.fallbackPreviewImage.alt}
                    width={CONTACT_INFO.fallbackPreviewImage.width}
                    height={CONTACT_INFO.fallbackPreviewImage.height}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    showFallback={false}
                    className="absolute inset-0 h-full w-full"
                    imgClassName="h-full w-full object-cover object-center opacity-35"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(33,23,15,0.75)_0%,rgba(16,13,10,0.92)_100%)]"
                  />
                  <div className="relative z-10 max-w-xs space-y-3 rounded-xl border border-gold/25 bg-canvas/85 backdrop-blur-md p-5 shadow-xl">
                    <MapPin className="mx-auto h-6 w-6 text-gold" />
                    <p className="font-display text-xl font-semibold text-cream">
                      {CONTACT_INFO.restaurantName}
                    </p>
                    <p className="font-sans text-xs leading-relaxed text-cream-muted">
                      {CONTACT_INFO.fullAddress}
                    </p>
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-gold-light">
                      {CONTACT_INFO.plusCode}
                    </p>
                  </div>
                </div>

                {mapState !== 'error' ? (
                  <iframe
                    title="Google Map — The Jeep Cafe, Balangoda, Sri Lanka"
                    src={CONTACT_INFO.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setMapState('loaded')}
                    onError={() => setMapState('error')}
                    className="relative z-10 h-full min-h-[300px] sm:min-h-[380px] w-full border-0 brightness-[0.9] contrast-[1.06] saturate-[0.85] hover:brightness-100 hover:saturate-100 transition-all duration-500"
                  />
                ) : null}
              </div>

              {/* Map Card Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gold/18 bg-surface/95 px-5 py-4">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-sans text-xs font-medium text-cream">
                    {CONTACT_INFO.addressLine1} {CONTACT_INFO.addressLine2}
                  </p>
                  <p className="font-sans text-[11px] text-cream-muted">
                    Plus Code: {CONTACT_INFO.plusCode} · {CONTACT_INFO.closingTime}
                  </p>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  href={CONTACT_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                  className="w-full sm:w-auto shrink-0"
                >
                  Get Directions
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
