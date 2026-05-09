import CaseStudyHeroBanner from "@/components/case-studies/CaseStudyHeroBanner";
import FacilitiesCoordinatorContent from "@/components/case-studies/FacilitiesCoordinatorContent";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function FacilitiesOperationsManagerPage() {
  return (
    <>
      <CaseStudyHeroBanner
        title="Facilities Coordinator"
        tags={[
          { label: "CLIENT" },
          { label: "RETAIL" },
        ]}
        imageSrc="/images/seniormanager2.webp"
        imageAlt="Facilities Coordinator"
      />
      <AnimatedSection>
        <FacilitiesCoordinatorContent />
      </AnimatedSection>
    </>
  );
}