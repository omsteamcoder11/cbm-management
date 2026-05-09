import SeniorPropertyManagerHero from "@/components/case-studies/SeniorPropertyManagerHero";
import SeniorPropertyManagerContent from "@/components/case-studies/SeniorPropertyManagerContent";
import SrPropertyMoreCases from "@/components/case-studies/SrPropertyManagerMoreCases";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function SeniorPropertyManagerPage() {
  return (
    <main>
      <SeniorPropertyManagerHero />
      <AnimatedSection><SeniorPropertyManagerContent /></AnimatedSection>
      <AnimatedSection><SrPropertyMoreCases /></AnimatedSection>
    </main>
  );
}