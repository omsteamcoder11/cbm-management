import type { Metadata } from "next";
import BecomeContractorHero from "@/components/about/BecomeContractorHero";
import BecomeContractorFeatures from "@/components/about/BecomeContractorFeatures";
import PaidOnTime from "@/components/about/PaidOnTime";
import TradeServicePartner from "@/components/about/TradeServicePartner";
import CBMSection from "@/components/about/CBMSection";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Become A CBM Contractor | CBM Facility Enterprises",
  description: "Join CBM as a service partner and trade contractor",
};

export default function BecomeContractorPage() {
  return (
    <main>
      <BecomeContractorHero />
      <AnimatedSection><BecomeContractorFeatures /></AnimatedSection>
      <AnimatedSection><PaidOnTime /></AnimatedSection>
      <AnimatedSection><TradeServicePartner /></AnimatedSection>
      <AnimatedSection><CBMSection /></AnimatedSection>
    </main>
  );
}