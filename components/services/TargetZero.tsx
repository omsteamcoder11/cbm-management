"use client";

import { useEffect, useState } from "react";

export default function TargetZero() {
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

      {/* LEFT: Image with diagonal RIGHT edge */}
      <div style={{
        position: "relative",
        height: isMobile ? "300px" : "500px",
        overflow: "hidden",
        clipPath: isMobile
          ? "none"
          : "polygon(0 0, 85% 0, 100% 100%, 0 100%)",
        borderRadius: isMobile ? "12px" : "0",
      }}>
        <img
          src="/images/target-zero.webp"
          alt="Target Zero"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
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
          fontSize: isMobile ? "1.8rem" : "2.4rem",
          fontWeight: 900,
          color: "#0d1117",
          margin: "0 0 28px 0",
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          fontFamily: "Arial Black, Arial, sans-serif",
        }}>
          Target Zero
        </h2>

        <p style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#1f2937",
          margin: "0 0 24px 0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 400,
        }}>
          CBM has a target of ZERO incidents resulting in injury, lost time or
          business disruption. Carrying out due diligence on every job is a critical
          part of CBM's contractor selection process.
        </p>

        <p style={{
          fontSize: isMobile ? "1rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#1f2937",
          margin: "0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 400,
        }}>
          This thorough process results in the lowest possible rate of incident. In our
          18 years in business, we have not had any reportable major incidents
          across 100,000+ completed jobs.
        </p>
      </div>

    </section>
  );
}