import { AwardsSection } from '@/components/home/awards-section'
import { ConsultationCta } from '@/components/home/consultation-cta'
import { EventsSection } from '@/components/home/events-section'
import { FaqSection } from '@/components/home/faq-section'
import { InsightsSection } from '@/components/home/insights-section'
import { JourneySection } from '@/components/home/journey-section'
import { PresenceSection } from '@/components/home/presence-section'
import { PropertyExplorer } from '@/components/home/property-explorer'
import { SiteFooter } from '@/components/home/site-footer'
import { TestimonialsSection } from '@/components/home/testimonials-section'
import { ValuesSection } from '@/components/home/values-section'
import { WhyUsSection } from '@/components/home/why-us-section'

export default function Page() {
  return (
    <main>
      <PropertyExplorer />
      <InsightsSection />
      <AwardsSection />
      <ConsultationCta />
      <WhyUsSection />
      <PresenceSection />
      <TestimonialsSection />
      <EventsSection />
      <JourneySection />
      <ValuesSection />
      <FaqSection />
      <SiteFooter />
    </main>
  )
}
