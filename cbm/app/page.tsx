import Hero from "@/components/Hero";
import HelpGrow from "@/components/HelpGrow";
import Clients from "@/components/Clients";
import Services from "@/components/Services";
import ValueCards from "@/components/ValueCards";
import PartnerWithUs from "@/components/about/PartnerWithUs";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Hero />
      <AnimatedSection><HelpGrow /></AnimatedSection>
      <AnimatedSection><Clients /></AnimatedSection>
      <AnimatedSection><Services /></AnimatedSection>
      <AnimatedSection><ValueCards /></AnimatedSection>
      <AnimatedSection><PartnerWithUs /></AnimatedSection>
    </main>
  );
}