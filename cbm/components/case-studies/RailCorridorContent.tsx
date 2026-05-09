"use client";

import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Our valued client schedules all projects months or years in advance. This level of planning ensures no major disruption to the rail service with minimal downtime.",
      "Projects involving various service providers and organisations need precise communication. It takes one stakeholder change or non-compliance to disrupt and shut down the entire project.",
      "The client was looking for a facility management provider to coordinate and manage time-critical projects. They needed to streamline communication and put in place a risk management process and ensure full compliance.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "CBM implemented a communication process for all stakeholders. This included scheduling the pre-work meetings with the Protection Officer for planned service delivery.",
      "We identify and verify compliance information for service providers so they are up to date with compliance information. Finally, we implemented the SWMS and Safety Inductions for the client.",
      "We prepared and reviewed the Rail Industry Worker Card and High-Risk Permits for compliance before the commencement of work.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "The seamless communication plan and adherence to compliance processes ensured smooth project execution without disruptions, while prioritizing the safety of service providers and stakeholders within the rail corridor.",
    ],
  },
];

export default function RailCorridorContent() {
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
        backgroundColor: "#ffffff",
        padding: isMobile ? "32px 24px" : "48px 80px",
      }}
    >
      {/* Content wrapper — 65% width like reference, left aligned */}
      <div
        style={{
          maxWidth: isMobile ? "100%" : "62%",
          margin: 0,
        }}
      >
        {/* Rail Industry heading */}
        <h2
          style={{
fontSize: isMobile ? "1.6rem" : "2.1rem",

            fontWeight: 700,
            color: "#0d0d0d",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            margin: "0 0 16px 0",
            letterSpacing: "-0.01em",
          }}
        >
          Rail Industry
        </h2>

        {/* Green divider */}
        <div
          style={{
            width: "100%",
            height: "2px",
            backgroundColor: "#6abf4b",
            marginBottom: "28px",
            borderRadius: "1px",
          }}
        />

        {/* Sections */}
        {sections.map((section, idx) => (
          <div key={idx}>

            {/* Section heading with green arrow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <span
                style={{
                  color: "#6abf4b",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  lineHeight: 1,
                  fontFamily: "Arial, sans-serif",
                  flexShrink: 0,
                }}
              >
                →
              </span>
              <h3
                style={{
fontSize: isMobile ? "1.3rem" : "1.7rem",
                  fontWeight: 700,
                  color: "#0d0d0d",
                  margin: 0,
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  letterSpacing: "-0.01em",
                }}
              >
                {section.title}
              </h3>
            </div>

            {/* Paragraphs */}
            <div>
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  style={{
fontSize: isMobile ? "1.05rem" : "1.18rem",

                    color: "#1c1c1c",
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    lineHeight: 1.75,
                    margin: "0 0 20px 0",
                    fontWeight: 400,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Green divider between sections */}
            {idx < sections.length - 1 && (
              <div
                style={{
                  width: "100%",
                  height: "2px",
                  backgroundColor: "#6abf4b",
                  margin: "16px 0 28px 0",
                  borderRadius: "1px",
                }}
              />
            )}
          </div>
        ))}

        {/* Back button */}
        <div style={{ marginTop: "44px", marginBottom: "12px" }}>
          
       <a    href="/case-studies"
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
            onMouseEnter={e =>
              ((e.currentTarget as HTMLElement).style.backgroundColor = "#1d4ed8")
            }
            onMouseLeave={e =>
              ((e.currentTarget as HTMLElement).style.backgroundColor = "#2563eb")
            }
          >
            ← Back to Case Studies
          </a>
        </div>

      </div>
    </section>
  );
}