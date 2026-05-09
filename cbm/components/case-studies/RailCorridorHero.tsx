"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function RailCorridorHero() {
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
        height: isMobile ? "320px" : "650px",
        overflow: "hidden",
      }}
    >
      <Image
        src="/images/railcorridor1.webp"
        alt="Project in Rail Corridor"
        fill
        priority
        style={{
          objectFit: "cover",
          objectPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 50%, transparent 100%)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: isMobile ? "28px" : "80px",
          left: isMobile ? "24px" : "80px",
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
          {["CLIENT", "RAIL"].map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: 700,
                padding: "5px 16px",
                borderRadius: "999px",
                letterSpacing: "0.06em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "stretch", gap: "16px" }}>
          <div style={{ width: "4px", backgroundColor: "#2563eb", borderRadius: "2px", flexShrink: 0 }} />
          <h1
            style={{
              fontSize: isMobile ? "1.75rem" : "3rem",
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              fontFamily: "Arial Black, sans-serif",
              lineHeight: 1.1,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            Project in Rail Corridor
          </h1>
        </div>
      </div>
    </section>
  );
}