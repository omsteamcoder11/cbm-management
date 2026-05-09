import RailCorridorHero from "@/components/case-studies/RailCorridorHero";
import RailCorridorContent from "@/components/case-studies/RailCorridorContent";
import MoreCaseStudies from "@/components/case-studies/MoreCaseStudies";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function RailCorridorPage() {
  return (
    <main style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>
      <RailCorridorHero />
      <AnimatedSection><RailCorridorContent /></AnimatedSection>
      <AnimatedSection><MoreCaseStudies exclude="/case-studies/rail-corridor" /></AnimatedSection>
    </main>
  );
}