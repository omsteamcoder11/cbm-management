import React from "react";

const CheckIcon = () => (
  <svg
    width="38"
    height="38"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0, display: "block" }}
  >
    <circle cx="22" cy="22" r="19" stroke="#6cc24a" strokeWidth="2.5" fill="none" />
    <polyline
      points="13,23 19,29 31,15"
      stroke="#6cc24a"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const ServiceItem = ({ text }: { text: string }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
  }}>
    <CheckIcon />
    <span style={{
      fontSize: "16px",
      fontFamily: "'Open Sans', Arial, sans-serif",
      fontWeight: 400,
      color: "#2a2a2a",
      lineHeight: 1.4,
    }}>
      {text}
    </span>
  </div>
);

const ServiceColumn = ({ title, items }: { title: string; items: string[] }) => (
  <div style={{ flex: "1 1 280px", minWidth: "250px" }}>
    <h2 style={{
      fontSize: "22px",
      fontWeight: 700,
      fontFamily: "'Open Sans', Arial, sans-serif",
      color: "#111111",
      marginBottom: "32px",
    }}>
      {title}
    </h2>
    <div>
      {items.map((item, i) => (
        <ServiceItem key={i} text={item} />
      ))}
    </div>
  </div>
);

export default function ServicesSection() {
  const maintenanceServices = [
    "General Maintenance / Handyman",
    "Minor and major building work",
    "Electrical",
    "Air conditioning / HVAC",
    "Plumbing",
    "Painting",
    "Landscaping",
    "Carpeting",
    "Flooring",
  ];

  const softServices = [
    "Grounds and garden maintenance",
    "Cleaning",
    "Pest control",
    "Waste removal",
    "Security",
    "Locksmith",
    "Fire equipment servicing",
    "Information Technology",
  ];

  const projectManagement = [
    "Building refurbishment",
    "Office Fit-outs",
    "Flooring",
    "Retail and shop fit-outs",
    "Commercial extensions & renovations",
    "New Constructions",
    "Signage and branding",
  ];

  return (
    <>
      <style>{`
        .services-wrapper {
          background-color: #f0efeb;
          width: 100%;
        }
        .services-title-area {
          text-align: center;
          padding: 60px 24px 20px;
        }
        .services-title {
          font-size: clamp(36px, 5vw, 56px);
          font-weight: 700;
          font-family: 'Open Sans', Arial, sans-serif;
          color: #111111;
          letter-spacing: 0px;
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .services-subtitle {
          font-size: 16px;
          color: #444;
          font-family: 'Open Sans', Arial, sans-serif;
          font-weight: 400;
        }
        .services-grid {
          max-width: 1200px;
          margin: 0 auto;
          padding: 52px 48px 80px;
          display: flex;
          gap: 60px;
          flex-wrap: wrap;
          align-items: flex-start;
        }
        @media (max-width: 960px) {
          .services-grid {
            gap: 40px;
            padding: 40px 32px 60px;
          }
        }
        @media (max-width: 700px) {
          .services-grid {
            flex-direction: column;
            gap: 36px;
            padding: 32px 20px 52px;
          }
          .services-title-area {
            padding: 40px 20px 16px;
          }
        }
      `}</style>

      <section className="services-wrapper">
        <div className="services-title-area">
          <h1 className="services-title">Our Services</h1>
          <p className="services-subtitle">
            This snapshot of our Asset Management services is by no means exhaustive.
          </p>
        </div>

        <div className="services-grid">
          <ServiceColumn title="Maintenance Services" items={maintenanceServices} />
          <ServiceColumn title="Soft Services" items={softServices} />
          <ServiceColumn title="Project Management" items={projectManagement} />
        </div>
      </section>
    </>
  );
}