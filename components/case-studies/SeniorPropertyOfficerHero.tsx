"use client";

import Image from "next/image";

export default function SeniorPropertyOfficerHero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
      }}
      className="hero-section"
    >
      {/* Background Image - Next.js optimized */}
      <Image
        src="/images/senoir.webp"
        alt="Senior Property Officer - CBM Facilities Group"
        fill
        priority
        style={{
          objectFit: "cover",
          objectPosition: "center",
          filter: "brightness(0.75) saturate(1.1)",
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.60) 100%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        className="hero-content"
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          height: "100%",
        }}
      >
        {/* Tags */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "16px",
            flexWrap: "wrap",
          }}
        >
          {["CLIENT", "RAIL"].map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "11px",
                fontWeight: 700,
                padding: "4px 14px",
                borderRadius: "999px",
                fontFamily: "Arial, sans-serif",
                letterSpacing: "0.05em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title with left green border */}
        <div
          style={{
            borderLeft: "4px solid #6abf4b",
            paddingLeft: "24px",
          }}
          className="hero-title-wrapper"
        >
          <h1
            className="hero-title"
            style={{
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              fontFamily:
                "'Arial Black', 'Arial Bold', Gadget, sans-serif",
              lineHeight: 1.1,
              textShadow: "0 2px 16px rgba(0,0,0,0.5)",
              letterSpacing: "-0.01em",
            }}
          >
            Senior Property Officer
          </h1>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx>{`
        .hero-section {
          height: 580px;
        }

        .hero-content {
          padding: 60px 80px;
        }

        .hero-title {
          font-size: 3.2rem;
        }

        .hero-title-wrapper {
          padding-left: 24px;
        }

        @media (max-width: 768px) {
          .hero-section {
            height: 420px;
          }

          .hero-content {
            padding: 32px 24px;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-title-wrapper {
            padding-left: 16px;
          }
        }
      `}</style>
    </section>
  );
}