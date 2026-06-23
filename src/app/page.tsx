"use client";

import { FadeSection } from "@/components/fade-section";
import { HeroSection } from "@/components/sections/hero";
import { AreasSection } from "@/components/sections/areas";
import { FeaturesMethodologySection } from "@/components/sections/features-methodology";
import { ContactSection } from "@/components/sections/contact";

export default function LandingPageAdvocacia() {
  return (
    <main className="min-h-screen bg-[#0b1220] text-white antialiased [text-rendering:optimizeLegibility]">
      <FadeSection>
        <HeroSection />
      </FadeSection>

      <FadeSection>
        <AreasSection />
      </FadeSection>

      <FadeSection>
        <FeaturesMethodologySection />
      </FadeSection>

      <FadeSection>
        <ContactSection />
      </FadeSection>
    </main>
  );
}