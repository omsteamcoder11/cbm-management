"use client";
import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Unreliable, non-compliant, service providers.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "CBM Facilities Group have been our preferred supplier for the past 10 years. The range of services and quality trades they provide as well as the vast area they cover is essential to us. The staff's attention to detail, verification of compliance and ensuring all WHS documents are provided to the highest industry standard is a must for our business.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "No job too big or small, CBM treat every job with the same high-quality standards & due diligence and comforting to know the work will be completed to meet our high expectations.",
      "Works are completed on time and within budget. Our team are more than satisfied!",
    ],
  },
];

export default function SeniorPropertyManagerContent() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section style={{ backgroundColor: "#ffffff", padding: isMobile ? "32px 24px" : "48px 80px" }}>
      <div style={{ maxWidth: isMobile ? "100%" : "62%", margin: 0 }}>

        <h2 style={{ fontSize: isMobile ? "1.6rem" : "2.1rem", fontWeight: 700, color: "#0d0d0d", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", margin: "0 0 16px 0", letterSpacing: "-0.01em" }}>
          Rail Industry
        </h2>

        <div style={{ width: "100%", height: "2px", backgroundColor: "#6abf4b", marginBottom: "28px", borderRadius: "1px" }} />

        {sections.map((section, idx) => (
          <div key={idx}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{ color: "#6abf4b", fontSize: "1.1rem", fontWeight: 700, lineHeight: 1, fontFamily: "Arial, sans-serif", flexShrink: 0 }}>→</span>
              <h3 style={{ fontSize: isMobile ? "1.3rem" : "1.7rem", fontWeight: 700, color: "#0d0d0d", margin: 0, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", letterSpacing: "-0.01em" }}>
                {section.title}
              </h3>
            </div>

            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} style={{ fontSize: isMobile ? "1.05rem" : "1.18rem", color: "#1c1c1c", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", lineHeight: 1.75, margin: "0 0 20px 0", fontWeight: 400 }}>
                {para}
              </p>
            ))}

            {idx < sections.length - 1 && (
              <div style={{ width: "100%", height: "2px", backgroundColor: "#6abf4b", margin: "16px 0 28px 0", borderRadius: "1px" }} />
            )}
          </div>
        ))}

        <div style={{ marginTop: "44px", marginBottom: "12px" }}>
          
         <a   href="/case-studies"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#2563eb", color: "#ffffff", fontSize: "0.9rem", fontWeight: 700, padding: "12px 28px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", letterSpacing: "0.03em" }}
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