"use client";
import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Before working with CBM, I experienced difficulties with other contract companies regarding compliance, job shutdowns and communication breakdowns between the contractor and contractor companies.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "CBM have gone above and beyond my expectations. Their communication skills not only by email but phone is second to none. Every job is well managed by the service team. They keep me up to date with compliance due dates and job completion dates.",
      "There is an ease of understanding by the service team with material waiting times or delays due to weather, providing extensions to the completion required dates if required. Their up-to-date mobile APP is easy to use to upload job progress and completion photos. Payment of jobs has always been on time. It's a pleasure to work with the CBM team.",
    ],
  },
];

export default function CarpentryContent() {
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
          General maintenance – Carpenter.
        </p>

        {sections.map((section, idx) => (
          <div key={idx}>
            <div style={{
              width: "100%",
              height: "2px",
              backgroundColor: "#6abf4b",
              marginBottom: "28px",
              borderRadius: "1px",
            }} />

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