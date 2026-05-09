import HeroBanner from "@/components/services/HeroBanner";
import ManagementSolutions from "@/components/services/ManagementSolutions";
import Beneficial from "@/components/services/Beneficial";
import OurServices from "@/components/services/OurServices";
import ReadyToChat from "@/components/services/ReadyToChat";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function IntegratedFacilitiesManagementPage() {
  return (
    <>
      <HeroBanner
        title="Integrated Facilities Management"
        imageSrc="/images/hero-banner.webp"
        imageAlt="Aerial coastal view"
      />
      <AnimatedSection><ManagementSolutions /></AnimatedSection>
      <AnimatedSection><Beneficial /></AnimatedSection>
      <AnimatedSection><OurServices /></AnimatedSection>
      <AnimatedSection><ReadyToChat /></AnimatedSection>
    </>
  );
}