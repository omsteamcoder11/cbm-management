"use client";

import Link from "next/link";

const cases = [
  {
    image: "/images/railcorridor1.webp",
    tags: [{ label: "CLIENT" }, { label: "RAIL" }],
    title: "Project in Rail Corridor",
    href: "/case-studies/rail-corridor",
  },
  {
    image: "/images/nationalmanager.webp",
    tags: [{ label: "CLIENT" }, { label: "FINANCE" }],
    title: "National Facilities Manager",
    href: "/case-studies/national-facilities-manager",
  },
  {
    image: "/images/supervisior.webp",
    tags: [{ label: "CLIENT" }, { label: "RETAIL" }],
    title: "Field Operations Supervisor",
    href: "/case-studies/field-operations-supervisor",
  },
  {
    image: "/images/facilitycoordiantor.webp",
    tags: [{ label: "CLIENT" }, { label: "GOVERNMENT" }],
    title: "Facility Coordinator – Government Offices",
    href: "/case-studies/facility-coordinator-government",
  },
  {
    image: "/images/ground2.webp",
    tags: [{ label: "SERVICE PARTNER" }],
    title: "Grounds Maintenance",
    href: "/case-studies/grounds-maintenance-1",
  },
  {
    image: "/images/ground5.webp",
    tags: [{ label: "SERVICE PARTNER" }],
    title: "Grounds Maintenance",
    href: "/case-studies/grounds-maintenance-2",
  },
  {
    image: "/images/carpentry3.webp",
    tags: [{ label: "SERVICE PARTNER" }],
    title: "Carpentry",
    href: "/case-studies/carpentry",
  },
  {
    image: "/images/plumber1.webp",
    tags: [{ label: "SERVICE PARTNER" }],
    title: "Plumbing",
    href: "/case-studies/plumbing",
  },
  {
    image: "/images/arborist.webp",
    tags: [{ label: "SERVICE PARTNER" }],
    title: "Arborist Services/Vegetation",
    href: "/case-studies/arborist",
  },
  {
    image: "/images/officer.webp",
    tags: [{ label: "CLIENT" }, { label: "RAIL" }],
    title: "Facilities Officer",
    href: "/case-studies/facilities-officer",
  },
  {
    image: "/images/workhealth.webp",
    tags: [{ label: "CLIENT" }, { label: "RAIL" }],
    title: "Work Health and Safety Coordinator",
    href: "/case-studies/whs-coordinator",
  },
  {
    image: "/images/senoir.webp",
    tags: [{ label: "CLIENT" }, { label: "RAIL" }],
    title: "Senior Property Officer",
    href: "/case-studies/senior-property-officer",
  },
  {
    image: "/images/seniorpropertymanager.webp",
    tags: [{ label: "CLIENT" }, { label: "RAIL" }],
    title: "Senior Property Manager",
    href: "/case-studies/senior-property-manager",
  },
  {
    image: "/images/childcare.webp",
    tags: [{ label: "CLIENT" }, { label: "CHILDCARE" }],
    title: "NSW Facilities Manager",
    href: "/case-studies/nsw-facilities-manager",
  },
  {
    image: "/images/facilitycoordiantor.webp",
    tags: [{ label: "CLIENT" }, { label: "RETAIL" }],
    title: "Facilities Coordinator",
    href: "/case-studies/facilities-operations-manager",
  },
];

export default function CaseStudiesGrid() {
  return (
    <>
      <style>{`
        .cs-section {
          background: #ffffff;
          padding: 48px 20px;
        }

        .cs-grid {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        /* ── Card ── */
        .cs-card {
          position: relative;
          overflow: hidden;
          height: 300px;
          cursor: pointer;
          display: block;
          text-decoration: none;
        }

        /* Image zoom on hover */
        .cs-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          filter: brightness(1.05) saturate(1.1);
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform;
        }

        .cs-card:hover img {
          transform: scale(1.07);
        }

        /* Gradient overlay */
        .cs-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.02) 20%,
            rgba(0,0,0,0.75) 100%
          );
          transition: background 0.4s ease;
        }

        .cs-card:hover .cs-overlay {
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.1) 20%,
            rgba(0,0,0,0.88) 100%
          );
        }

        /* Green bottom border reveal on hover */
        .cs-card::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 3px;
          background: #6abf4b;
          transition: width 0.4s ease;
          z-index: 3;
        }

        .cs-card:hover::after {
          width: 100%;
        }

        /* Content */
        .cs-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 24px;
          z-index: 2;
          transform: translateY(4px);
          transition: transform 0.4s ease;
        }

        .cs-card:hover .cs-content {
          transform: translateY(0px);
        }

        /* Tags */
        .cs-tags {
          display: flex;
          gap: 6px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }

        .cs-tag {
          background-color: #2563eb;
          color: #ffffff;
          font-size: 10px;
          font-weight: 700;
          padding: 3px 12px;
          border-radius: 999px;
          font-family: Arial, sans-serif;
          letter-spacing: 0.05em;
        }

        /* Title */
        .cs-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 12px 0;
          font-family: Arial Black, Arial, sans-serif;
          line-height: 1.2;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
        }

        /* Learn More */
        .cs-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #ffffff;
          font-size: 0.88rem;
          font-weight: 600;
          font-family: Arial, sans-serif;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.3s ease, transform 0.3s ease, color 0.2s;
        }

        .cs-card:hover .cs-link {
          opacity: 1;
          transform: translateY(0);
        }

        .cs-link:hover {
          color: #6abf4b;
        }

        .cs-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2px solid currentColor;
          font-size: 0.8rem;
          transition: background 0.2s, border-color 0.2s;
        }

        /* ── Fade-in on scroll ── */
        .cs-card {
          opacity: 0;
          transform: translateY(24px);
          animation: fadeUp 0.5s ease forwards;
        }

        @keyframes fadeUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Stagger delay per card (up to 15 cards) */
        .cs-card:nth-child(1)  { animation-delay: 0.05s; }
        .cs-card:nth-child(2)  { animation-delay: 0.10s; }
        .cs-card:nth-child(3)  { animation-delay: 0.15s; }
        .cs-card:nth-child(4)  { animation-delay: 0.20s; }
        .cs-card:nth-child(5)  { animation-delay: 0.25s; }
        .cs-card:nth-child(6)  { animation-delay: 0.30s; }
        .cs-card:nth-child(7)  { animation-delay: 0.35s; }
        .cs-card:nth-child(8)  { animation-delay: 0.40s; }
        .cs-card:nth-child(9)  { animation-delay: 0.45s; }
        .cs-card:nth-child(10) { animation-delay: 0.50s; }
        .cs-card:nth-child(11) { animation-delay: 0.55s; }
        .cs-card:nth-child(12) { animation-delay: 0.60s; }
        .cs-card:nth-child(13) { animation-delay: 0.65s; }
        .cs-card:nth-child(14) { animation-delay: 0.70s; }
        .cs-card:nth-child(15) { animation-delay: 0.75s; }

        /* ── Tablet (600px+) ── */
        @media (min-width: 600px) {
          .cs-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }

          .cs-card {
            height: 340px;
          }
        }

        /* ── Desktop (900px+) ── */
        @media (min-width: 900px) {
          .cs-section {
            padding: 80px 48px;
          }

          .cs-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }

          .cs-card {
            height: 420px;
          }

          .cs-title {
            font-size: 1.3rem;
          }
        }

        /* ── Large Desktop (1200px+) ── */
        @media (min-width: 1200px) {
          .cs-section {
            padding: 80px 80px;
          }

          .cs-card {
            height: 460px;
          }
        }
      `}</style>

      <section className="cs-section">
        <div className="cs-grid">
          {cases.map((item, index) => (
            <Link key={index} href={item.href} className="cs-card">

              <img src={item.image} alt={item.title} />

              <div className="cs-overlay" />

              <div className="cs-content">
                <div className="cs-tags">
                  {item.tags.map((tag) => (
                    <span key={tag.label} className="cs-tag">{tag.label}</span>
                  ))}
                </div>

                <h3 className="cs-title">{item.title}</h3>

                <span className="cs-link">
                  Learn More
                  <span className="cs-arrow">→</span>
                </span>
              </div>

            </Link>
          ))}
        </div>
      </section>
    </>
  );
}