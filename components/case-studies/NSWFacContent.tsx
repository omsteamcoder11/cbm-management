"use client";
import { useEffect, useState } from "react";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "Facility maintenance across multiple sites requires effective coordination with contractors, facility coordinators and various stakeholders to ensure jobs are attended on time and within budget.",
      "Our valued client faces multiple challenges while working with facility management companies, including lack of communication, unreliable and non-compliant contractors and a lack of process management.",
      "They were looking for a facilities management company to manage the coordination process with contractors and improve internal communication with management.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "We implemented an integrated facilities management solution for the client with our proven project management process.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "We customised the communication and compliance processes specific to the childcare industry. Our proven systems meant contractors attend to jobs on time and within budget.",
      "We overcame the communication challenges by being the single point of contact with our service partners. Proper communication flows in both directions with regular reporting of job updates. This ensures management is kept in the loop at all times.",
      "Finally, we guaranteed that all contractors attending the sites were fully compliant and onboarded effectively, leading to higher quality work and better outcomes.",
      "\"It's been a total pleasure to have worked with CBM. I know I have at times been demanding, but through it all, we kept the customer happy and we always managed a laugh at the end. You have also taught me so much more about the facilities management sphere and its challenges and I'm much wiser for that.\"",
    ],
  },
];

export default function NSWFacilitiesContent() {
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
          National Childcare Industry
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