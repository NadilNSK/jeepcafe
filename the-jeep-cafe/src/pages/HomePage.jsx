import { Card, Container, Divider, HeroSection, Navbar, SectionHeading } from '../components'
import { UPCOMING_SECTIONS } from '../data/restaurantData'

/**
 * Primary landing page rendering the sticky Navbar, full-screen HeroSection,
 * and section anchors supporting smooth navigation and active section tracking.
 */
export function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-cream">
      <Navbar />

      <main>
        <HeroSection />

        {UPCOMING_SECTIONS.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className="py-24 sm:py-28 scroll-mt-16"
          >
            <Container>
              {index > 0 ? <Divider ornament className="mb-16 sm:mb-20" /> : null}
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
