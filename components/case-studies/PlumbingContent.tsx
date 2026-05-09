"use client";
import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "I have worked with facility management groups previously and found it hard to get clear scope of works for jobs. I would be chasing them which would be very time consuming and not effective.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "With CBM I am sent much more information for each job, which makes it easier to be more prepared for jobs. I also like that I can talk directly with all stakeholders, this helps to provide clearer communication when discussing the job specifics.",
      "One of the great things about CBM is that they provide feedback on your work. I have had 2 audits on my work so far and each time the feedback has been very good, I find this very rewarding.",
    ],
  },
];

export default function PlumbingContent() {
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
          Commercial plumbing.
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
          
       <a     href="/case-studies"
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