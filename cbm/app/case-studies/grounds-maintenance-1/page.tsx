import GroundsMaintenanceHero from "@/components/case-studies/GroundsMaintenanceHero";
import GroundsMaintenanceContent from "@/components/case-studies/GroundsMaintenanceContent";
import GroundsMaintenanceMoreCases2 from "@/components/case-studies/GroundsMaintenanceMoreCases2";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function GroundsMaintenancePage() {
  return (
    <main>
      <GroundsMaintenanceHero />
      <AnimatedSection><GroundsMaintenanceContent /></AnimatedSection>
      <AnimatedSection><GroundsMaintenanceMoreCases2 /></AnimatedSection>
    </main>
  );
}