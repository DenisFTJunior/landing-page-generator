import type { ComponentType } from "react";
import type { SectionConfig, SectionType } from "@/types/sections";
import { HeroSection } from "./HeroSection";
import { TextSection } from "./TextSection";
import { SplitSection } from "./SplitSection";
import { VideoSection } from "./VideoSection";
import { CardsSection } from "./CardsSection";
import { FeaturesSection } from "./FeaturesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { FaqSection } from "./FaqSection";
import { CtaSection } from "./CtaSection";
import { FooterSection } from "./FooterSection";

/* ── Section Registry ──
 * Maps section type -> component.
 * To add a new section type:
 *   1. Create types in types/sections.ts
 *   2. Add Zod schema in schemas/sections.ts
 *   3. Create component in components/sections/
 *   4. Register it here
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const sectionRegistry: Record<SectionType, ComponentType<{ config: any }>> = {
  hero: HeroSection,
  text: TextSection,
  split: SplitSection,
  video: VideoSection,
  cards: CardsSection,
  features: FeaturesSection,
  testimonials: TestimonialsSection,
  faq: FaqSection,
  cta: CtaSection,
  footer: FooterSection,
};

export function renderSection(section: SectionConfig, index: number) {
  const Component = sectionRegistry[section.type];
  if (!Component) {
    console.warn(`[Landing] Unknown section type: "${section.type}" (id: ${section.id}). Skipping.`);
    return null;
  }
  return <Component key={section.id ?? index} config={section} />;
}
