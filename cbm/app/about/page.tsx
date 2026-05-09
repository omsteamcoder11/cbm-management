import type { Metadata } from "next";
import HeroBanner from "@/components/about/HeroBanner";
import RegionalHeart from "@/components/about/RegionalHeart";
import StatsBar from "@/components/about/StatsBar";
import TrackRecord from "@/components/about/TrackRecord";
import PartnerWithUs from "@/components/about/PartnerWithUs";
import AnimatedSection from "@/components/shared/AnimatedSection";

export const metadata: Metadata = {
  title: "Our Story | CBM Facility Enterprises",
  description: "Learn about CBM Facility Enterprises",
};

export default function AboutPage() {
  return (
    <div className="pt-20 pb-16">
      <HeroBanner />
      <AnimatedSection><RegionalHeart /></AnimatedSection>
      <AnimatedSection><StatsBar /></AnimatedSection>
      <AnimatedSection><TrackRecord /></AnimatedSection>
      <AnimatedSection><PartnerWithUs /></AnimatedSection>
    </div>
  );
}