"use client";

import { useEffect, useState } from "react";

export default function SolutionsFocus() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      minHeight: isMobile ? "auto" : "560px",
      background: "#ffffff",
      padding: isMobile ? "48px 24px" : "80px 80px",
      gap: isMobile ? "36px" : "80px",
      alignItems: "center",
    }}>

      {/* LEFT: Image with diagonal right edge */}
      <div style={{
        position: "relative",
        height: isMobile ? "280px" : "480px",
        overflow: "hidden",
        clipPath: "polygon(0 0, 85% 0, 100% 100%, 0 100%)",
      }}>
        <img
          src="/images/solutions-focus.webp"
          alt="Solutions Focus"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>

      {/* RIGHT: Text Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}>
        <h2 style={{
          fontSize: isMobile ? "1.6rem" : "2.2rem",
          fontWeight: 900,
          color: "#0d1117",
          margin: "0 0 28px 0",
          lineHeight: 1.25,
          letterSpacing: "-0.02em",
          fontFamily: "Arial Black, Arial, sans-serif",
        }}>
          Get more time to focus on business
          strategies = enable growth and fulfill
          potential.
        </h2>

        <p style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#1f2937",
          margin: "0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 400,
        }}>
          Our solutions-focused approach to all facility management is
          systematically and strategically designed to address your needs. If
          you're experiencing any of the following issues, we can provide
          affordable and efficient solutions.
        </p>
      </div>

    </section>
  );
}