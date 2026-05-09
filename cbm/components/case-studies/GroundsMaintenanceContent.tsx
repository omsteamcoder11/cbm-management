"use client";

import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "It's great to have a client with a central point of contact, the entire team always support us, it certainly helps us to keep things moving.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "CBM has always offered fabulous communication. They assist us to problem solve where needed. We find this particularly helpful!",
      "CBM's services and mobile APP are very proactive which helps us to save time on paperwork.",
    ],
  },
];

export default function GroundsMaintenanceContent() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{
      backgroundColor: "#ffffff",
      padding: isMobile ? "32px 24px" : "48px 80px",
    }}>
      <div style={{ maxWidth: isMobile ? "100%" : "62%", margin: 0 }}>

        {/* About */}
        <h2 style={{
          fontSize: isMobile ? "1.5rem" : "1.95rem",
          fontWeight: 700,
          color: "#0d0d0d",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          margin: "0 0 12px 0",
          letterSpacing: "-0.01em",
        }}>
          About
        </h2>

        <p style={{
          fontSize: isMobile ? "1.05rem" : "1.18rem",
          color: "#1c1c1c",
          fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
          lineHeight: 1.75,
          margin: "0 0 28px 0",
          fontWeight: 400,
        }}>
          Commercial grounds maintenance.
        </p>

        {/* Sections */}
        {sections.map((section, idx) => (
          <div key={idx}>
            {/* Green divider */}
            <div style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#6abf4b",
              marginBottom: "28px",
              borderRadius: "1px",
            }} />

            {/* Heading */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "20px",
            }}>
              <span style={{
                color: "#6abf4b",
                fontSize: "1.1rem",
                fontWeight: 700,
                fontFamily: "Arial, sans-serif",
                flexShrink: 0,
              }}>→</span>
              <h3 style={{
                fontSize: isMobile ? "1.3rem" : "1.7rem",
                fontWeight: 700,
                color: "#0d0d0d",
                margin: 0,
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                letterSpacing: "-0.01em",
              }}>
                {section.title}
              </h3>
            </div>

            {/* Paragraphs */}
            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} style={{
                fontSize: isMobile ? "1.05rem" : "1.18rem",
                color: "#1c1c1c",
                fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                lineHeight: 1.75,
                margin: "0 0 20px 0",
                fontWeight: 400,
              }}>
                {para}
              </p>
            ))}
          </div>
        ))}

        {/* Back button */}
        <div style={{ marginTop: "44px", marginBottom: "12px" }}>
          
         <a   href="/case-studies"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontSize: "0.9rem",
              fontWeight: 700,
              padding: "12px 28px",
              borderRadius: "999px",
              textDecoration: "none",
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              letterSpacing: "0.03em",
            }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = "#1d4ed8")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = "#2563eb")}
          >
            ← Back to Case Studies
          </a>
        </div>

      </div>
    </section>
  );
}