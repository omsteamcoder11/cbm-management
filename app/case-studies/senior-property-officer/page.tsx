import SeniorPropertyOfficerHero from "@/components/case-studies/SeniorPropertyOfficerHero";
import SeniorPropertyOfficerContent from "@/components/case-studies/SeniorPropertyOfficerContent";
import SeniorPropertyManagerMoreCases from "@/components/case-studies/SrPropertyManagerMoreCases";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function SeniorPropertyOfficerPage() {
  return (
    <main>
      <SeniorPropertyOfficerHero />
      <AnimatedSection><SeniorPropertyOfficerContent /></AnimatedSection>
      <AnimatedSection><SeniorPropertyManagerMoreCases /></AnimatedSection>
    </main>
  );
}