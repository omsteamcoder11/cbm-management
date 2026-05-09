"use client";

import { useEffect, useRef, ReactNode } from "react";
import SolutionsHeroBanner from "@/components/services/SolutionsHeroBanner";
import SolutionsFocus from "@/components/services/SolutionsFocus";
import ProblemsAccordion from "@/components/services/ProblemsAccordion";
import ReadyToChat from "@/components/services/ReadyToChat";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function SolutionsPage() {
  return (
    <>
      <SolutionsHeroBanner />
      <AnimatedSection><SolutionsFocus /></AnimatedSection>
      <AnimatedSection><ProblemsAccordion /></AnimatedSection>
      <AnimatedSection><ReadyToChat /></AnimatedSection>
    </>
  );
}