"use client";

import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Wanting to transition from city-based service suppliers to a local community focused service.",
      "We were dealing with the challenges of major works being completed by out-of-town suppliers.",
      "Local businesses and communities were not happy that the large city-based businesses were getting all their larger local work, quality issues and recalls were a problem.",
      "Local contractors were not wanting to attend and fix post install issues as they were not being given the opportunities to tender for the larger works.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "The procurement, facilitation of WHS, client compliance, due diligence and development of a supplier network with a depth and reach that we could not create ourselves.",
      "Resulting in local contractors and often customers of the branches attending the works.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "Local contractors taking pride in their workmanship on display in their town.",
      "Reduced cost, reduced travel, customers, and staff happy their branch was supporting their own.",
      "Improved service delivery for our client.",
      "An outstanding partnership between UGL and CBM.",
    ],
  },
];

export default function NationalFacilitiesContent() {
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
      <div style={{ maxWidth: isMobile ? "100%" : "62%", margin: 0 }}>

        {/* Banking Sector heading */}
        <h2
          style={{
            fontSize: isMobile ? "1.5rem" : "1.95rem",
            fontWeight: 700,
            color: "#0d0d0d",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            margin: "0 0 12px 0",
            letterSpacing: "-0.01em",
          }}
        >
          Banking Sector
        </h2>

        {/* Testimonial quote */}
        <p
          style={{
            fontSize: isMobile ? "1.05rem" : "1.18rem",
            color: "#1c1c1c",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            lineHeight: 1.75,
            margin: "0 0 20px 0",
            fontWeight: 400,
          }}
        >
          The entire CBM team continually impress me as you commit to do everything you say you do!
        </p>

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
          
          <a  href="/case-studies"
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