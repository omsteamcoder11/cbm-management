"use client";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Maintenance Planning and End-to-end Asset Lifecycles",
    icon: "⚙️",
    accent: "#0ea5e9",
    items: [
      "Commercial air conditioning & heating unit servicing",
      "Electrical upgrades",
      "Appliance servicing",
    ],
  },
  {
    title: "Energy Efficiency",
    icon: "⚡",
    accent: "#22c55e",
    items: [
      "Light and exit lighting systems",
      "LED changeovers",
      "Solar systems",
      "Water storage",
    ],
  },
  {
    title: "Reporting and Auditing",
    icon: "📋",
    accent: "#f59e0b",
    items: [
      "Fire systems and alarms",
      "Plumbing systems",
      "Annual test and tags",
      "Security gate and lock checks",
    ],
  },
];

function CheckIcon({ color }: { color: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      style={{ flexShrink: 0, marginTop: "2px" }}
    >
      <circle cx="10" cy="10" r="9.5" stroke={color} strokeWidth="1.5" fill={`${color}18`} />
      <path
        d="M6 10.5l2.8 2.8 5.2-5.2"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), index * 120);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: "16px",
        padding: "36px 32px",
        border: `1px solid ${hovered ? service.accent + "55" : "#e5e7eb"}`,
        boxShadow: hovered
          ? `0 20px 48px -12px ${service.accent}22, 0 4px 16px -4px rgba(0,0,0,0.06)`
          : "0 2px 8px rgba(0,0,0,0.04)",
        transform: visible
          ? hovered
            ? "translateY(-4px)"
            : "translateY(0)"
          : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transition:
          "opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease, border-color 0.3s ease",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: service.accent,
          borderRadius: "16px 16px 0 0",
          transform: hovered ? "scaleX(1)" : "scaleX(0.35)",
          transformOrigin: "left",
          transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
        }}
      />

      {/* Icon badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: `${service.accent}14`,
          marginBottom: "20px",
          fontSize: "20px",
          border: `1px solid ${service.accent}28`,
          transition: "transform 0.3s ease",
          transform: hovered ? "scale(1.1)" : "scale(1)",
        }}
      >
        {service.icon}
      </div>

      <h3
        style={{
          fontSize: "17px",
          fontWeight: "700",
          color: "#0f172a",
          marginBottom: "24px",
          lineHeight: "1.4",
          letterSpacing: "-0.2px",
          fontFamily: "'Sora', sans-serif",
        }}
      >
        {service.title}
      </h3>

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {service.items.map((item, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              marginBottom: i < service.items.length - 1 ? "14px" : 0,
            }}
          >
            <CheckIcon color={service.accent} />
            <span
              style={{
                fontSize: "14.5px",
                color: "#374151",
                lineHeight: "1.6",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AssetManagementServices() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTitleVisible(true);
      },
      { threshold: 0.2 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=DM+Sans:wght@400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        @media (max-width: 960px) {
          .ams-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .ams-grid { grid-template-columns: 1fr !important; }
          .ams-title { font-size: 30px !important; }
          .ams-section { padding: 60px 0 !important; }
          .ams-inner  { padding: 0 20px !important; }
        }
      `}</style>

      <section
        className="ams-section"
        style={{
          background: "linear-gradient(160deg, #f0f4ff 0%, #f8fafc 50%, #f0fdf4 100%)",
          padding: "100px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative blobs */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "-80px",
            right: "-80px",
            width: "360px",
            height: "360px",
            borderRadius: "50%",
            background: "radial-gradient(circle, #bfdbfe44 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "-60px",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background: "radial-gradient(circle, #bbf7d044 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="ams-inner"
          style={{ maxWidth: "1180px", margin: "0 auto", padding: "0 40px" }}
        >
          {/* Header */}
          <div
            ref={titleRef}
            style={{
              textAlign: "center",
              marginBottom: "64px",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            {/* Eyebrow label */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#0ea5e914",
                border: "1px solid #0ea5e930",
                borderRadius: "100px",
                padding: "6px 16px",
                marginBottom: "20px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "600", color: "#0369a1", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Sans', sans-serif" }}>
                Our Services
              </span>
            </div>

            <h2
              className="ams-title"
              style={{
                fontSize: "42px",
                fontWeight: "800",
                color: "#0f172a",
                margin: "0 0 16px",
                letterSpacing: "-0.8px",
                lineHeight: "1.15",
                fontFamily: "'Sora', sans-serif",
              }}
            >
              Asset Management Services
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#64748b",
                margin: "0 auto",
                maxWidth: "520px",
                lineHeight: "1.7",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              This snapshot of our Asset Management services is by no means exhaustive.
            </p>
          </div>

          {/* Cards Grid */}
          <div
            className="ams-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "28px",
            }}
          >
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}