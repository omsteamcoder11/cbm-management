import type { Metadata } from "next";
import StrategicAssetHeroBanner from "@/components/services/StrategicAssetHeroBanner";
import ProtectingYourAssets from "@/components/services/ProtectingYourAssets";
import PreventativeProactive from "@/components/services/PreventativeProactive";
import AssetManagementServices from "@/components/services/AssetManagementServices";
import ReadyToChat from "@/components/services/ReadyToChat";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Strategic Asset Management | CBM Facility Enterprises",
  description: "Strategic Asset Management services by CBM",
};

export default function StrategicAssetManagementPage() {
  return (
    <main className="pt-20">
      <StrategicAssetHeroBanner />
      <AnimatedSection><ProtectingYourAssets /></AnimatedSection>
      <AnimatedSection><PreventativeProactive /></AnimatedSection>
      <AnimatedSection><AssetManagementServices /></AnimatedSection>
      <AnimatedSection><ReadyToChat /></AnimatedSection>
    </main>
  );
}