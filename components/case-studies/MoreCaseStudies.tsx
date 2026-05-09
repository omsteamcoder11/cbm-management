"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface CaseStudyCard {
  image: string;
  tags: string[];
  title: string;
  href: string;
}

interface MoreCaseStudiesProps {
  exclude?: string;
}

const allCases: CaseStudyCard[] = [
{ image: "/images/railcorridor1.webp", tags: ["CLIENT", "RAIL"], title: "Project in Rail Corridor", href: "/case-studies/rail-corridor" },  { image: "/images/nationalmanager.webp", tags: ["CLIENT", "FINANCE"], title: "National Facilities Manager", href: "/case-studies/national-facilities-manager" },
  { image: "/images/supervisior.webp", tags: ["CLIENT", "RETAIL"], title: "Field Operations Supervisor", href: "/case-studies/field-operations-supervisor" },
  { image: "/images/facilitycoordiantor.webp", tags: ["CLIENT", "GOVERNMENT"], title: "Facility Coordinator – Government Offices", href: "/case-studies/facility-coordinator-government" },
  { image: "/images/ground2.webp", tags: ["SERVICE PARTNER"], title: "Grounds Maintenance", href: "/case-studies/grounds-maintenance-1" },
  { image: "/images/carpentry3.webp", tags: ["SERVICE PARTNER"], title: "Carpentry", href: "/case-studies/carpentry" },
  { image: "/images/plumber1.webp", tags: ["SERVICE PARTNER"], title: "Plumbing", href: "/case-studies/plumbing" },
  { image: "/images/arborist.webp", tags: ["SERVICE PARTNER"], title: "Arborist Services/Vegetation", href: "/case-studies/arborist" },
  { image: "/images/officer.webp", tags: ["CLIENT", "RAIL"], title: "Facilities Officer", href: "/case-studies/facilities-officer" },
  { image: "/images/workhealth.webp", tags: ["CLIENT", "RAIL"], title: "Work Health and Safety Coordinator", href: "/case-studies/whs-coordinator" },
  { image: "/images/senoir.webp", tags: ["CLIENT", "RAIL"], title: "Senior Property Officer", href: "/case-studies/senior-property-officer" },
  { image: "/images/seniorpropertymanager.webp", tags: ["CLIENT", "RAIL"], title: "Senior Property Manager", href: "/case-studies/senior-property-manager" },
  { image: "/images/childcare.webp", tags: ["CLIENT", "CHILDCARE"], title: "NSW Facilities Manager", href: "/case-studies/nsw-facilities-manager" },
  { image: "/images/facilitycoordiantor.webp", tags: ["CLIENT", "RETAIL"], title: "Facilities Coordinator", href: "/case-studies/facilities-operations-manager" },
];

export default function MoreCaseStudies({ exclude }: MoreCaseStudiesProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const filtered = allCases.filter((c) => c.href !== exclude).slice(0, 3);

  return (
    <section style={{ backgroundColor: "#f8f8f8", padding: isMobile ? "48px 24px" : "72px 80px" }}>
      <h2 style={{ fontSize: isMobile ? "1.6rem" : "2rem", fontWeight: 800, color: "#0d0d0d", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", textAlign: "center", margin: "0 0 40px 0", letterSpacing: "-0.01em" }}>
        More case studies
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "24px", maxWidth: "1400px", margin: "0 auto" }}>
        {filtered.map((item, idx) => (
          
          <a  key={idx}
            href={item.href}
            style={{ textDecoration: "none", display: "block" }}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <div style={{ position: "relative", borderRadius: "0px", overflow: "hidden", height: isMobile ? "280px" : "460px", cursor: "pointer", boxShadow: hoveredIdx === idx ? "0 8px 32px rgba(0,0,0,0.18)" : "0 4px 16px rgba(0,0,0,0.10)", transition: "box-shadow 0.3s ease" }}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                style={{ objectFit: "cover", objectPosition: "center", transform: hoveredIdx === idx ? "scale(1.06)" : "scale(1)", transition: "transform 0.5s ease" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.04) 30%, rgba(0,0,0,0.78) 100%)", zIndex: 1 }} />
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px", zIndex: 2 }}>
                <div style={{ display: "flex", gap: "6px", marginBottom: "10px", flexWrap: "wrap", alignItems: "center" }}>
                  {item.tags.map((tag, tIdx) => (
                    <span key={tag} style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ backgroundColor: "#2563eb", color: "#ffffff", fontSize: "10px", fontWeight: 700, padding: "4px 14px", borderRadius: "999px", fontFamily: "Arial, sans-serif", letterSpacing: "0.05em" }}>
                        {tag}
                      </span>
                      {tIdx < item.tags.length - 1 && (
                        <span style={{ color: "#ffffff", fontSize: "12px", fontFamily: "Arial, sans-serif" }}>,</span>
                      )}
                    </span>
                  ))}
                </div>
                <h3 style={{ fontSize: isMobile ? "1.1rem" : "1.3rem", fontWeight: 800, color: "#ffffff", margin: "0 0 14px 0", fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", lineHeight: 1.2, textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
                  {item.title}
                </h3>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#ffffff", fontSize: "0.92rem", fontWeight: 600, fontFamily: "Arial, sans-serif" }}>
                  Learn more
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "28px", height: "28px", borderRadius: "50%", border: "2px solid #ffffff", fontSize: "0.85rem", backgroundColor: hoveredIdx === idx ? "rgba(255,255,255,0.2)" : "transparent", transition: "background 0.2s" }}>
                    →
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}