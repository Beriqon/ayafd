import { CtaSection } from "@/components/home/cta-section"
import { Hero } from "@/components/home/hero"
import { HowItWorks } from "@/components/home/how-it-works"
import { ServicesSection } from "@/components/home/services"
import { TrustStrip } from "@/components/home/trust-strip"
import { WhyUs } from "@/components/home/why-us"

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServicesSection />
      <HowItWorks />
      <WhyUs />
      <CtaSection />
    </>
  )
}
