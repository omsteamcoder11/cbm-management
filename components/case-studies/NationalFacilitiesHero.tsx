"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function NationalFacilitiesHero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: isMobile ? "320px" : "520px",
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/nationalmanager.webp"
        alt="National Facilities Manager"
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center" }}
      />

      {/* Dark gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.68) 100%)",
          zIndex: 1,
        }}
      />

      {/* Bottom-left content */}
      <div
        style={{
          position: "absolute",
          bottom: isMobile ? "28px" : "48px",
          left: isMobile ? "24px" : "80px",
          right: isMobile ? "24px" : "auto",
          zIndex: 2,
        }}
      >
        {/* Tags */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
          {["CLIENT", "FINANCE"].map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: 700,
                padding: "5px 16px",
                borderRadius: "999px",
                fontFamily: "Arial, sans-serif",
                letterSpacing: "0.06em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title with left blue bar */}
        <div style={{ display: "flex", alignItems: "stretch", gap: "16px" }}>
          <div
            style={{
              width: "4px",
              minHeight: isMobile ? "44px" : "60px",
              backgroundColor: "#2563eb",
              borderRadius: "2px",
              flexShrink: 0,
            }}
          />
          <h1
            style={{
              fontSize: isMobile ? "1.75rem" : "2.8rem",
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              fontFamily: "Arial Black, Arial, sans-serif",
              lineHeight: 1.15,
              textShadow: "0 2px 12px rgba(0,0,0,0.45)",
              maxWidth: isMobile ? "100%" : "700px",
            }}
          >
            National Facilities Manager
          </h1>
        </div>
      </div>
    </section>
  );
}