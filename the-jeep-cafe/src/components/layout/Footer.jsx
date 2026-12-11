import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ExternalLink, MapPin, Phone } from 'lucide-react'
import { BRAND_MOTION } from '../../data/designTokens'
import { CONTACT_INFO, FOOTER_CONTENT, NAV_LINKS } from '../../data/restaurantData'
import { scrollToSection } from '../../hooks/useScrollState'
import { BrandLogo } from '../brand/BrandLogo'
import { Container } from '../ui/Container'
import { Divider } from '../ui/Divider'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Premium four-column restaurant footer featuring the authentic shop-front footer logo,
 * smooth-scroll quick links, verified Balangoda contact details, and copyright bar.
 */
export function Footer() {
  const prefersReducedMotion = useReducedMotion()

  const handleLinkClick = (event, targetId) => {
    event.preventDefault()
    scrollToSection(targetId, targetId === 'home' ? 0 : 76)
  }

  return (
    <footer className="relative border-t border-gold/20 bg-surface/95 text-cream overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_0%,rgba(51,35,25,0.45)_0%,rgba(16,13,10,0.92)_100%)]"
      />

      <Container className="relative z-10 py-16 sm:py-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: BRAND_MOTION.durationBase, ease: BRAND_MOTION.easeLuxury }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8"
        >
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(event) => handleLinkClick(event, 'home')}
              aria-label="THE JEEP CAFE — Back to top"
              className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
            >
              <BrandLogo variant="footer" size="md" />
            </a>
            <p className="font-sans text-sm leading-relaxed text-cream-muted max-w-xs">
              {FOOTER_CONTENT.brandIntro}
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => handleLinkClick(event, link.id)}
                    className="group inline-flex items-center gap-2 font-sans text-sm text-cream/85 hover:text-gold-light transition-all duration-300 hover:translate-x-1 focus-visible:outline-none focus-visible:text-gold-light"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-gold-light transition-all duration-300 group-hover:w-3"
                    />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Contact
            </h3>
            <div className="space-y-3.5 font-sans text-sm text-cream-muted">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 font-medium text-cream hover:text-gold-light transition-colors duration-300 focus-visible:outline-none focus-visible:text-gold-light"
              >
                <Phone className="h-4 w-4 text-gold shrink-0" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <div className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" />
                <p>
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </p>
              </div>

              <a
                href={CONTACT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-gold-light hover:text-cream transition-colors duration-300 focus-visible:outline-none focus-visible:underline"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Column 4 — Visit */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Visit
            </h3>
            <ul className="space-y-2.5 font-sans text-sm text-cream-muted leading-relaxed">
              {FOOTER_CONTENT.visitLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li className="text-xs text-gold/90 pt-1">Plus Code: {CONTACT_INFO.plusCode}</li>
            </ul>
          </div>
        </motion.div>

        <Divider className="my-10 sm:my-12" />

        {/* Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-cream-muted">
          <p className="text-center sm:text-left">
            &copy; {CURRENT_YEAR} The Jeep Cafe. All rights reserved.
          </p>

          <button
            type="button"
            onClick={(event) => handleLinkClick(event, 'home')}
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-gold-light hover:text-cream transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:underline"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
