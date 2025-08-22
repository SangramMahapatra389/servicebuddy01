import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { ServiceBookingSection } from "@/components/service-booking-section"
import { HomeServicesSection } from "@/components/home-services-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <div id="services">
        <ServicesSection />
      </div>
      <HomeServicesSection />
      <HowItWorksSection />
      <ServiceBookingSection />
    </main>
  )
}
