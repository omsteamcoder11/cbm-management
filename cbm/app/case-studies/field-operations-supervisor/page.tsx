import type { Metadata } from "next";
import FieldOperationsHero from "@/components/case-studies/FieldOperationsHero";
import FieldOperationsContent from "@/components/case-studies/FieldOperationsContent";
import MoreCaseStudies from "@/components/case-studies/MoreCaseStudies";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Field Operations Supervisor | CBM Facilities Group",
  description: "Case study: Field Operations Supervisor – CBM Facilities Group",
};

export default function FieldOperationsPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <FieldOperationsHero />
      <AnimatedSection><FieldOperationsContent /></AnimatedSection>
      <AnimatedSection><MoreCaseStudies exclude="/case-studies/field-operations-supervisor" /></AnimatedSection>
    </main>
  );
}