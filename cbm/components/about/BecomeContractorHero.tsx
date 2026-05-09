// src/components/about/BecomeContractorHero.tsx
import Image from "next/image";

export default function BecomeContractorHero() {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "500px",
      overflow: "hidden",
    }}>
      {/* Background Image */}
      <Image
        src="/images/become-contractor.webp"
        alt="Become a CBM Service Partner"
        fill
        priority
        style={{
          objectFit: "cover",
          objectPosition: "center",
          filter: "brightness(0.72) saturate(1.1)",
        }}
      />

      {/* Dark gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)",
      }} />

      {/* Bottom-left text with green bar */}
      <div style={{
        position: "absolute",
        bottom: "48px",
        left: "48px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}>
        {/* Green vertical bar */}
        <div style={{
          width: "4px",
          height: "64px",
          backgroundColor: "#22c55e",
          flexShrink: 0,
        }} />

        <h1 style={{
          color: "#ffffff",
          fontSize: "clamp(2rem, 4vw, 3.4rem)",
          fontWeight: "800",
          margin: 0,
          lineHeight: "1.15",
          fontFamily: "Helvetica Neue, Arial, sans-serif",
          letterSpacing: "-0.02em",
          textShadow: "0 2px 12px rgba(0,0,0,0.3)",
        }}>
          Become a CBM Service Partner
        </h1>
      </div>
    </section>
  );
}