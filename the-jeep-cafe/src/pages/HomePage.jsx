import {
  ContactSection,
  Footer,
  GallerySection,
  HeroSection,
  MenuSection,
  Navbar,
  OurStorySection,
} from '../components'

/**
 * Primary landing page assembling all completed sections for THE JEEP CAFE:
 * Navbar, HeroSection, OurStorySection, MenuSection, GallerySection, ContactSection, and Footer.
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-cream">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:font-sans focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-canvas focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <OurStorySection />
        <MenuSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
