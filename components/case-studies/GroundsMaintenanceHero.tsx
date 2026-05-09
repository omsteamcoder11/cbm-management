"use client";
import { useEffect, useState } from "react";

export default function GroundsMaintenanceHero() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: isMobile ? "60vh" : "75vh",
      minHeight: isMobile ? "320px" : "480px",
      overflow: "hidden",
    }}>
      <img
        src="/images/ground2.webp"
        alt="Grounds Maintenance"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
        }}
      />

      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 100%)",
      }} />

      <div style={{
        position: "absolute",
        bottom: isMobile ? "32px" : "60px",
        left: isMobile ? "24px" : "80px",
      }}>
        <div style={{ marginBottom: "16px" }}>
          <span style={{
            backgroundColor: "#2563eb",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: 700,
            padding: "5px 16px",
            borderRadius: "999px",
            fontFamily: "Arial, sans-serif",
            letterSpacing: "0.08em",
          }}>
            SERVICE PARTNER
          </span>
        </div>

        <div style={{ borderLeft: "4px solid #ffffff", paddingLeft: "20px" }}>
          <h1 style={{
            fontSize: isMobile ? "2rem" : "3.2rem",
            fontWeight: 900,
            color: "#ffffff",
            margin: 0,
            fontFamily: "Arial Black, Arial, sans-serif",
            lineHeight: 1.15,
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}>
            Grounds Maintenance
          </h1>
        </div>
      </div>
    </section>
  );
}