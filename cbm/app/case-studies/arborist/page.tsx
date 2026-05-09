"use client";

import { useEffect, useRef, ReactNode } from "react";
import ArboristHero from "@/components/case-studies/ArboristHero";
import ArboristContent from "@/components/case-studies/ArboristContent";
import ArboristMoreCases from "@/components/case-studies/ArboristMoreCases";

function AnimatedSection({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.classList.add("anim-visible");
      return;
    }

    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add("anim-visible");
            observer.unobserve(el);
          }
        },
        { threshold: 0.07, rootMargin: "0px 0px -50px 0px" }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, 50);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      ref={ref}
      className="anim-hidden"
      style={{ transitionDelay: `${delay}ms`, width: "100%" }}
    >
      {children}
    </div>
  );
}

export default function ArboristPage() {
  return (
    <>
      <style>{`
        .anim-hidden {
          opacity: 0;
          transform: translateY(40px);
          transition:
            opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }
        .anim-visible {
          opacity: 1 !important;
          transform: translateY(0px) !important;
        }
      `}</style>

      <main>
        <ArboristHero />
        <AnimatedSection delay={0}>
          <ArboristContent />
        </AnimatedSection>
        <AnimatedSection delay={0}>
          <ArboristMoreCases />
        </AnimatedSection>
      </main>
    </>
  );
}