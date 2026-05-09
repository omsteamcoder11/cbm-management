import PlumbingHero from "@/components/case-studies/PlumbingHero";
import PlumbingContent from "@/components/case-studies/PlumbingContent";
import PlumbingMoreCases from "@/components/case-studies/PlumbingMoreCases";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function PlumbingPage() {
  return (
    <main>
      <PlumbingHero />
      <AnimatedSection><PlumbingContent /></AnimatedSection>
      <AnimatedSection><PlumbingMoreCases /></AnimatedSection>
    </main>
  );
}