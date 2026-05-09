"use client";
import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Unresponsive contractors and communication breakdowns.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "We have been using CBM Services for all my 4.5 years in my Role Managing the Spotlight & Anaconda Helpdesk.",
      "Strong relationship with the Team over time who understand us as a client, our needs and expectations and our processes plus minimal staff changes on their end also assist this or we have never noticed which is also a compliment to their handover processes.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "CBM is one of our most preferred suppliers for several reasons:",
      "CBM give us peace of mind, I don't need to worry if they received our WO/Email or Not and know they are arranging accordingly, will email, call and or ask for feedback/further information.",
      "Will always give us feedback regarding timing, contractors and are prompt in replying to requests, updates or Queries.",
      "Client and Supplier are one Team, we have a shared common interest and working towards the same goal for longevity in this unknown world. The Team at CBM are friendly and understand when we are flustered with work and maybe a little emotional, they do not take it personal – we all understand we are in the same boat.",
    ],
  },
];

export default function FacilitiesCoordinatorContent() {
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
          Retail Industry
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