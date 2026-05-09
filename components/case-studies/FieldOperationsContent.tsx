"use client";

import { useEffect, useState } from "react";

const challengesList = [
  "Engaging reliable, responsive service providers.",
  "Poor communication, always chasing contractors for updates.",
  "Non inducted and non or incorrectly licensed contractors attending to complete works on sites.",
  "Non transparent pricing.",
];

const sections = [
  {
    title: "Solutions",
    paragraphs: [
      "The procurement, facilitation of WHS, client compliance and due diligence, greatly improved communication and systemised processes at every stage of the works. Local contractors attending the works at the supermarkets their family's support.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "Relief that the CBM Team has my back and is working with me to get the results I need to keep our stores operating efficiently.",
    ],
  },
];

export default function FieldOperationsContent() {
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

        {/* Industry Label */}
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
          National Supermarket Chain
        </h2>

        {/* Testimonial quote */}
        <p
          style={{
            fontSize: isMobile ? "1.05rem" : "1.18rem",
            color: "#1c1c1c",
            fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
            lineHeight: 1.75,
            margin: "0 0 8px 0",
            fontWeight: 400,
          }}
        >
          On visiting our head office, he was given a tour and overview of our entire operations
          and most importantly our contractor management and service team processes.
        </p>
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
          His response was &apos;wow I can see that CBM really do have us covered&apos; and I really enjoy working with you guys.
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

        {/* Challenges section with bullet list */}
        <div>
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
              Challenges
            </h3>
          </div>

          {/* Bullet list */}
          <ul
            style={{
              margin: "0 0 8px 0",
              paddingLeft: "20px",
            }}
          >
            {challengesList.map((item, idx) => (
              <li
                key={idx}
                style={{
                  fontSize: isMobile ? "1.05rem" : "1.18rem",
                  color: "#1c1c1c",
                  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                  lineHeight: 1.75,
                  marginBottom: "10px",
                  fontWeight: 400,
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Solutions & Results sections */}
        {sections.map((section, idx) => (
          <div key={idx}>

            {/* Green divider */}
            <div
              style={{
                width: "100%",
                height: "2px",
                backgroundColor: "#6abf4b",
                margin: "16px 0 28px 0",
                borderRadius: "1px",
              }}
            />

            {/* Section heading */}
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

          </div>
        ))}

        {/* Back button */}
        <div style={{ marginTop: "44px", marginBottom: "12px" }}>
          
           <a href="/case-studies"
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