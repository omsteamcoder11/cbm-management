import type { Metadata } from "next";
import QualitySafetyHeroBanner from "@/components/services/QualitySafetyHeroBanner";
import QualityControlled from "@/components/services/QualityControlled";
import SaferHands from "@/components/services/SaferHands";
import TargetZero from "@/components/services/TargetZero";
import ReadyToChat from "@/components/services/ReadyToChat";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Quality, Safety & Risk Management | CBM Facility Enterprises",
  description: "Quality, Safety & Risk Management services by CBM",
};

export default function QualitySafetyPage() {
  return (
    <main className="pt-20">
      <QualitySafetyHeroBanner />
      <AnimatedSection><QualityControlled /></AnimatedSection>
      <AnimatedSection><SaferHands /></AnimatedSection>
      <AnimatedSection><TargetZero /></AnimatedSection>
      <AnimatedSection><ReadyToChat /></AnimatedSection>
    </main>
  );
}