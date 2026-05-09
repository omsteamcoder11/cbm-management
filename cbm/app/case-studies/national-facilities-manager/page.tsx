import type { Metadata } from "next";
import NationalFacilitiesHero from "@/components/case-studies/NationalFacilitiesHero";
import NationalFacilitiesContent from "@/components/case-studies/NationalFacilitiesContent";
import MoreCaseStudies from "@/components/case-studies/MoreCaseStudies";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "National Facilities Manager | CBM Facilities Group",
  description: "Case study: National Facilities Manager – CBM Facilities Group",
};

export default function NationalFacilitiesPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <NationalFacilitiesHero />
      <AnimatedSection><NationalFacilitiesContent /></AnimatedSection>
      <AnimatedSection><MoreCaseStudies exclude="/case-studies/national-facilities-manager" /></AnimatedSection>
    </main>
  );
}