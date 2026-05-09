"use client";

import { useEffect, useState } from "react";

const benefits = [
  "Improved response times",
  "Improved flexibility and scalability",
  "Increased efficiencies",
  "Reduced operational costs",
  "Reduced safety incidents",
  "Reduced call-out and travel fees",
  "Quality assurance",
  "Clearer communication",
  "Absolute accountability",
  "Reduced downtime",
  "Increased sales",
];

export default function Beneficial() {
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
      minHeight: isMobile ? "auto" : "580px",
      background: "#ffffff",
      padding: isMobile ? "40px 20px" : "60px 80px",
      gap: isMobile ? "32px" : "60px",
      alignItems: "center",
    }}>

      {/* LEFT: Text Content */}
      <div style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}>
        <h2 style={{
          fontSize: isMobile ? "1.6rem" : "2rem",
          fontWeight: 900,
          color: "#111827",
          margin: "0 0 24px 0",
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          fontFamily: "Arial Black, Arial, sans-serif",
        }}>
          Beneficial Outcomes
        </h2>

        <p style={{
          fontSize: isMobile ? "0.95rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#374151",
          margin: "0 0 20px 0",
          fontFamily: "Arial, sans-serif",
        }}>
          Our proven management processes combined with skilled and reliable
          service partners results in multiple end benefits for our clients.
        </p>

        <p style={{
          fontSize: isMobile ? "0.95rem" : "1.05rem",
          lineHeight: 1.9,
          color: "#374151",
          margin: "0 0 16px 0",
          fontFamily: "Arial, sans-serif",
          fontWeight: 600,
        }}>
          Improve your ROI with:
        </p>

        <ul style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: "8px 24px",
        }}>
          {benefits.map((item) => (
            <li
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                fontSize: isMobile ? "0.9rem" : "1rem",
                color: "#374151",
                fontFamily: "Arial, sans-serif",
                lineHeight: 1.6,
              }}
            >
              <span style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: "#111827",
                flexShrink: 0,
              }} />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT: Image with diagonal LEFT edge */}
      <div style={{
        position: "relative",
        height: isMobile ? "280px" : "480px",
        overflow: "hidden",
        clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
      }}>
        <img
          src="/images/beneficial-outcomes.webp"
          alt="Beneficial Outcomes"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
      </div>

    </section>
  );
}