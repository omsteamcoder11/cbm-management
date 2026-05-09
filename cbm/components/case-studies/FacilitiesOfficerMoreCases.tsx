"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const moreCases = [
  {
    image: "/images/workhealth.webp",
    tags: ["CLIENT", "RAIL"],
    title: "Work Health and Safety Coordinator",
    href: "/case-studies/whs-coordinator",
  },
  {
    image: "/images/senoir.webp",
    tags: ["CLIENT", "RAIL"],
    title: "Senior Property Officer",
    href: "/case-studies/senior-property-officer",
  },
  {
    image: "/images/railcorridor1.webp",
    tags: ["CLIENT", "RAIL"],
    title: "Project in Rail Corridor",
    href: "/case-studies/rail-corridor",
  },
];

export default function FacilitiesOfficerMoreCases() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      backgroundColor: "#f9fafb",
      padding: isMobile ? "48px 24px" : "80px 80px",
    }}>
      <h2 style={{
        fontSize: isMobile ? "1.6rem" : "2rem",
        fontWeight: 700,
        color: "#0d0d0d",
        fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
        textAlign: "center",
        marginBottom: "40px",
        letterSpacing: "-0.01em",
      }}>
        More case studies
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
        gap: "28px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}>
        {moreCases.map((item, index) => (
          <div
            key={index}
            style={{
              position: "relative",
              borderRadius: "16px",
              overflow: "hidden",
              height: isMobile ? "280px" : "420px",
              cursor: "pointer",
              boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
            }}
            onMouseEnter={e => {
              const img = (e.currentTarget as HTMLElement).querySelector("img");
              if (img) img.style.transform = "scale(1.06)";
            }}
            onMouseLeave={e => {
              const img = (e.currentTarget as HTMLElement).querySelector("img");
              if (img) img.style.transform = "scale(1)";
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                display: "block",
                transition: "transform 0.5s ease",
              }}
            />
            <div style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 30%, rgba(0,0,0,0.75) 100%)",
            }} />
            <div style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "24px",
            }}>
              <div style={{ display: "flex", gap: "6px", marginBottom: "10px" }}>
                {item.tags.map(tag => (
                  <span key={tag} style={{
                    backgroundColor: "#2563eb",
                    color: "#ffffff",
                    fontSize: "11px",
                    fontWeight: 700,
                    padding: "4px 14px",
                    borderRadius: "999px",
                    fontFamily: "Arial, sans-serif",
                    letterSpacing: "0.05em",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
              <h3 style={{
                fontSize: isMobile ? "1.1rem" : "1.3rem",
                fontWeight: 800,
                color: "#ffffff",
                margin: "0 0 14px 0",
                fontFamily: "Arial Black, Arial, sans-serif",
                lineHeight: 1.2,
              }}>
                {item.title}
              </h3>
              <Link
                href={item.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontFamily: "Arial, sans-serif",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = "#6abf4b")}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = "#ffffff")}
              >
                Learn more →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}