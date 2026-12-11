import {
  Card,
  Container,
  Divider,
  GallerySection,
  HeroSection,
  MenuSection,
  Navbar,
  OurStorySection,
  SectionHeading,
} from '../components'
import { UPCOMING_SECTIONS } from '../data/restaurantData'

/**
 * Primary landing page rendering the sticky Navbar, HeroSection, OurStorySection,
 * MenuSection, GallerySection, and Contact placeholder section.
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

        {UPCOMING_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="py-24 sm:py-28 scroll-mt-16"
          >
            <Container>
              <Divider ornament className="mb-16 sm:mb-20" />
              <Card padding="lg" className="space-y-4">
                <SectionHeading
                  eyebrow={section.eyebrow}
                  title={section.title}
                  subtitle={section.subtitle}
                />
              </Card>
            </Container>
          </section>
        ))}
      </main>
    </div>
  )
}
