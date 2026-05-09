"use client";

import { useEffect, useState } from "react";

export default function ManagementSolutions() {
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
      padding: isMobile ? "32px 20px" : "60px 80px",
      gap: isMobile ? "28px" : "60px",
      alignItems: "center",
    }}>

      {/* LEFT: Image — diagonal on ALL screens */}
      <div style={{
        position: "relative",
        height: isMobile ? "260px" : "460px",
        overflow: "hidden",
        clipPath: "polygon(0 0, 85% 0, 100% 100%, 0 100%)",
      }}>
        <img
          src="/images/management-solutions.webp"
          alt="Management Solutions"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>

      {/* RIGHT: Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}>

        <h2 style={{
          fontSize: isMobile ? "1.5rem" : "2rem",
          fontWeight: 900,
          color: "#111827",
          margin: "0 0 24px 0",
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          fontFamily: "Arial Black, Arial, sans-serif",
        }}>
          Management Solutions
        </h2>

        <p style={{
          fontSize: isMobile ? "0.95rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#374151",
          margin: "0 0 20px 0",
          fontFamily: "Arial, sans-serif",
        }}>
          CBM is solely focused on delivering streamlined facility and project
          management from our vast network of trusted trade services. We leverage
          time-tested relationships with reputable contractors to provide
          customised and flexible solutions.
        </p>

        <p style={{
          fontSize: isMobile ? "0.95rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#374151",
          margin: "0",
          fontFamily: "Arial, sans-serif",
        }}>
          Enjoying the ease of engagement through a single point of
          communication, you'll experience proactive attitudes, personal
          coordination, seamless trade implementation and end-to-end quality
          assurance.
        </p>

      </div>
    </section>
  );
}