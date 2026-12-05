import { AboutSection } from "@/components/sections/about-section";
import { AudienceStrip } from "@/components/sections/audience-strip";
import { AudiencesSection } from "@/components/sections/audiences-section";
import { FaqSection } from "@/components/sections/faq-section";
import { Hero } from "@/components/sections/hero";
import { OffersSection } from "@/components/sections/offers-section";
import { ProcessSection } from "@/components/sections/process-section";
import { QuoteSection } from "@/components/sections/quote-section";
import { SeasonSection } from "@/components/sections/season-section";
import { ServicesSection } from "@/components/sections/services-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceStrip />
      <ServicesSection />
      <AudiencesSection />
      <OffersSection />
      <SeasonSection />
      <ProcessSection />
      <AboutSection />
      <FaqSection />
      <QuoteSection />
    </>
  );
}
