import CaseStudiesHeroBanner from "@/components/case-studies/CaseStudiesHeroBanner";
import CaseStudiesGrid from "@/components/case-studies/CaseStudiesGrid";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHeroBanner />
      <AnimatedSection><CaseStudiesGrid /></AnimatedSection>
    </>
  );
}