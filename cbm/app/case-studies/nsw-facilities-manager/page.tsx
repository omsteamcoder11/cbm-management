import NSWFacilitiesHero from "@/components/case-studies/NSWFacHero";
import NSWFacilitiesContent from "@/components/case-studies/NSWFacContent";
import NSWFacilitiesMoreCases from "@/components/case-studies/NSWFacMoreCases";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function NSWFacilitiesManagerPage() {
  return (
    <main>
      <NSWFacilitiesHero />
      <AnimatedSection><NSWFacilitiesContent /></AnimatedSection>
      <AnimatedSection><NSWFacilitiesMoreCases /></AnimatedSection>
    </main>
  );
}