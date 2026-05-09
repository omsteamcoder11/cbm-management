"use client";

import { useEffect, useRef, ReactNode } from "react";

export default function AnimatedSection({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { el.classList.add("anim-visible"); return; }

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
    <div ref={ref} className="anim-hidden" style={{ transitionDelay: `${delay}ms`, width: "100%" }}>
      {children}
    </div>
  );
}