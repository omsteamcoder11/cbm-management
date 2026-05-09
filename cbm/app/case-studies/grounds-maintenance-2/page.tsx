import GroundsMaintenanceHero2 from "@/components/case-studies/GroundsMaintenanceHero2";
import GroundsMaintenanceContent2 from "@/components/case-studies/GroundsMaintenanceContent2";
import GroundsMaintenanceMoreCases2 from "@/components/case-studies/GroundsMaintenanceMoreCases2";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function GroundsMaintenancePage2() {
  return (
    <main>
      <GroundsMaintenanceHero2 />
      <AnimatedSection><GroundsMaintenanceContent2 /></AnimatedSection>
      <AnimatedSection><GroundsMaintenanceMoreCases2 /></AnimatedSection>
    </main>
  );
}