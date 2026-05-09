import ComplianceHeroBanner from "@/components/about/ComplianceHeroBanner";
import ComplianceAssured from "@/components/about/ComplianceAssured";
import AlwaysAccountable from "@/components/about/AlwaysAccountable";
import Qualitycontrol from "@/components/about/Qualitycontrol";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function CompliancePageClient() {
  return (
<main style={{ background: "#ffffff", display: "flex", flexDirection: "column" }}>      <ComplianceHeroBanner />
      <AnimatedSection><ComplianceAssured /></AnimatedSection>
      <AnimatedSection><AlwaysAccountable /></AnimatedSection>
      <AnimatedSection><Qualitycontrol /></AnimatedSection>
    </main>
  );
}