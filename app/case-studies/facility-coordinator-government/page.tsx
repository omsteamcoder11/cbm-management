import type { Metadata } from "next";
import GovernmentHero from "@/components/case-studies/GovernmentHero";
import GovernmentContent from "@/components/case-studies/GovernmentContent";
import MoreCaseStudies from "@/components/case-studies/MoreCaseStudies";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Facility Coordinator – Government Offices | CBM Facilities Group",
  description: "Case study: Facility Coordinator – Government Offices – CBM Facilities Group",
};

export default function GovernmentPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <GovernmentHero />
      <AnimatedSection><GovernmentContent /></AnimatedSection>
      <AnimatedSection><MoreCaseStudies exclude="/case-studies/facility-coordinator-government" /></AnimatedSection>
    </main>
  );
}