import {
  Card,
  Container,
  Divider,
  HeroSection,
  MenuSection,
  Navbar,
  OurStorySection,
  SectionHeading,
} from '../components'
import { UPCOMING_SECTIONS } from '../data/restaurantData'

/**
 * Primary landing page rendering the sticky Navbar, HeroSection, OurStorySection,
 * MenuSection, and remaining section anchors for Gallery and Contact.
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-cream">
      <Navbar />

      <main>
        <HeroSection />

        <OurStorySection />

        <MenuSection />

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
