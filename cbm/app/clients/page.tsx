import ClientsHeroBanner from "@/components/clients/ClientsHeroBanner";
import ClientsIntro from "@/components/clients/ClientsIntro";
import ClientLogos from "@/components/clients/ClientLogos";
import ReadyToChat from "@/components/services/ReadyToChat";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function ClientsPage() {
  return (
    <>
      <ClientsHeroBanner />
      <AnimatedSection><ClientsIntro /></AnimatedSection>
      <AnimatedSection><ClientLogos /></AnimatedSection>
      <AnimatedSection><ReadyToChat /></AnimatedSection>
    </>
  );
}