import WHSCoordinatorHero from "@/components/case-studies/WHSCoordinatorHero";
import WHSCoordinatorContent from "@/components/case-studies/WHSCoordinatorContent";
import WHSCoordinatorMoreCases from "@/components/case-studies/WHSCoordinatorMoreCases";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function WHSCoordinatorPage() {
  return (
    <main>
      <WHSCoordinatorHero />
      <AnimatedSection><WHSCoordinatorContent /></AnimatedSection>
      <AnimatedSection><WHSCoordinatorMoreCases /></AnimatedSection>
    </main>
  );
}