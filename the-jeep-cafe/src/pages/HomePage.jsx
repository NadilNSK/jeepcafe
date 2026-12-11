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
      <Navbar />

      <main>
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
