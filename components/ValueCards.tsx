"use client";
import { useState, useEffect, useRef } from "react";

const stats = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <circle cx="22" cy="22" r="13" stroke="url(#sg1)" strokeWidth="2.5" fill="none" />
        <path d="M16 22l5 5 8-9" stroke="url(#sg1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="22" y1="35" x2="22" y2="42" stroke="url(#sg1)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="32" y1="14" x2="38" y2="8" stroke="url(#sg1)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="7" r="3" stroke="url(#sg1)" strokeWidth="2" fill="none" />
      </svg>
    ),
    value: 21,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="20" r="13" stroke="url(#sg2)" strokeWidth="2.5" fill="none" />
        <polygon points="24,13 26.5,18.5 32.5,18.5 28,22.5 30,28 24,24.5 18,28 20,22.5 15.5,18.5 21.5,18.5" stroke="url(#sg2)" strokeWidth="1.8" fill="none" strokeLinejoin="round" />
        <path d="M14 38c0-5.5 4.5-9 10-9s10 3.5 10 9" stroke="url(#sg2)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    value: 130,
    suffix: "k+",
    label: "Jobs Completed",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg3" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <path d="M24 6C17 6 7 11 5 20C5 30 13 38 19 42C21 43.5 23 45 24 48C25 45 27 43.5 29 42C35 38 43 30 43 20C41 11 31 6 24 6Z" stroke="url(#sg3)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <circle cx="24" cy="22" r="5" stroke="url(#sg3)" strokeWidth="2.2" fill="none" />
      </svg>
    ),
    value: 8000,
    suffix: "+",
    label: "Sites Serviced",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg4" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="18" r="7" stroke="url(#sg4)" strokeWidth="2.5" fill="none" />
        <circle cx="32" cy="18" r="7" stroke="url(#sg4)" strokeWidth="2.5" fill="none" />
        <path d="M6 40c1-7 5-11 10-11M42 40c-1-7-5-11-10-11M22 29h4" stroke="url(#sg4)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M22 29c0 4 8 4 8 0" stroke="url(#sg4)" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    ),
    value: 6500,
    suffix: "+",
    label: "Service Providers",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <path d="M24 5L8 13V26C8 38 16 46.5 24 49C32 46.5 40 38 40 26V13L24 5Z" stroke="url(#sg5)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
        <rect x="19" y="22" width="10" height="11" rx="2" stroke="url(#sg5)" strokeWidth="2.2" fill="none" />
        <path d="M21 22v-3a3 3 0 016 0v3" stroke="url(#sg5)" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
    value: 200,
    suffix: "k+",
    label: "Safety Checks",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="sg6" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        <path d="M18 38V28a6 6 0 0112 0v10" stroke="url(#sg6)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <rect x="14" y="34" width="20" height="11" rx="3" stroke="url(#sg6)" strokeWidth="2.5" fill="none" />
        <path d="M24 10l2 5 5 .7-3.6 3.5.9 5L24 21.5l-4.3 2.7.9-5L17 15.7l5-.7z" stroke="url(#sg6)" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
    value: 20,
    suffix: "k+",
    label: "Inductions Verified",
  },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function ValueCards() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700&display=swap');

        .vc-wrapper {
          background: #ffffff;
          overflow-x: hidden;
        }

        .vc-stats-container {
          padding: 80px 24px;
          max-width: 1280px;
          margin: 0 auto;
          position: relative;
        }

        .vc-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .vc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .vc-eyebrow-line {
          height: 2px;
          width: 30px;
          background: #22c55e;
        }

        .vc-eyebrow-text {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #22c55e;
        }

        .vc-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 900;
          color: #0f172a;
          line-height: 1.1;
        }

        .vc-title span { color: #22c55e; }

        /* Stats Grid Responsiveness */
        .vc-stats-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          background: #f1f5f9;
          gap: 1px; /* Creates the border effect between items */
          border: 1px solid #f1f5f9;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.03);
        }

        .vc-stat-item {
          background: white;
          padding: 40px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: all 0.3s ease;
        }

        .vc-stat-number {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.8rem, 3vw, 2.5rem);
          font-weight: 700;
          color: #0f172a;
          margin: 12px 0 6px;
          letter-spacing: -0.02em;
        }

        .vc-stat-label {
          font-family: 'DM Sans', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          line-height: 1.3;
        }

        /* Large Info Cards */
        .vc-cards-section {
          padding: 0 24px 80px;
          max-width: 1280px;
          margin: 0 auto;
        }

        .vc-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
        }

        .vc-card {
          background: #0f172a;
          border-radius: 32px;
          padding: clamp(30px, 5vw, 60px);
          position: relative;
          overflow: hidden;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }

        .vc-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(15, 23, 42, 0.2);
        }

        .vc-card-glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, #1d4ed8, #22c55e);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .vc-card:hover .vc-card-glow { opacity: 1; }

        .vc-card-title {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 700;
          color: white;
          margin: 24px 0 20px;
        }

        .vc-card-desc {
          font-family: 'DM Sans', sans-serif;
          font-size: clamp(0.9rem, 1.5vw, 1rem);
          color: #94a3b8;
          line-height: 1.8;
        }

        /* MEDIA QUERIES FOR RESPONSIVENESS */
        @media (max-width: 1100px) {
          .vc-stats-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 768px) {
          .vc-stats-container { padding: 60px 20px; }
          .vc-header { margin-bottom: 40px; }
          .vc-stats-grid { grid-template-columns: repeat(2, 1fr); border-radius: 16px; }
          .vc-cards-grid { grid-template-columns: 1fr; gap: 20px; }
          .vc-cards-section { padding: 0 20px 60px; }
          .vc-stat-item { padding: 30px 12px; }
        }

        @media (max-width: 480px) {
          .vc-stats-grid { grid-template-columns: repeat(2, 1fr); }
          .vc-stat-number { font-size: 1.6rem; }
          .vc-stat-label { font-size: 10px; }
          .vc-card { padding: 35px 25px; border-radius: 24px; }
        }
          
        /* Special case for very small phones */
        @media (max-width: 350px) {
          .vc-stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="vc-wrapper">
        <div className="vc-stats-container">
          <div className="vc-header">
            <div className="vc-eyebrow">
              <div className="vc-eyebrow-line" />
              <span className="vc-eyebrow-text">By The Numbers</span>
              <div className="vc-eyebrow-line" />
            </div>
            <h2 className="vc-title">
              Proven <span>Track Record</span>
            </h2>
          </div>

          <div className="vc-stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="vc-stat-item">
                <div className="vc-stat-icon">{s.icon}</div>
                <div className="vc-stat-number">
                  <CountUp target={s.value} suffix={s.suffix} />
                </div>
                <div className="vc-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <section className="vc-cards-section">
          <div className="vc-cards-grid">
            {[
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 52 52" fill="none">
                    <path d="M26 6L10 14V28C10 39.5 18 49.2 28 52C38 49.2 46 39.5 46 28V14L26 6Z" stroke="#22c55e" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
                    <path d="M18 28L23.5 33.5L34 22" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: "Safety First",
                description: "We're accountable for the safety of every team member. That's why we don't send anyone to a site that doesn't meet compliance requirements. When you partner with us, you benefit from a team of contractors who are properly assessed, qualified, licensed, and insured.",
              },
              {
                icon: (
                  <svg width="48" height="48" viewBox="0 0 52 52" fill="none">
                    <path d="M26 8C20 8 10 13 8 22C8 33 15 40 21 44C23 45.5 25 47 26 50C27 47 29 45.5 31 44C37 40 44 33 44 22C42 13 32 8 26 8Z" stroke="#22c55e" strokeWidth="2.5" strokeLinejoin="round" fill="none" />
                    <circle cx="26" cy="23" r="5" stroke="#22c55e" strokeWidth="2.5" fill="none" />
                  </svg>
                ),
                title: "Australian-owned",
                description: "As an Australian-owned business with a national footprint, we understand the importance of keeping money in the local economy. Our network with locally sourced trade partners allows us to support local economies while building lasting partnerships across Australia.",
              },
            ].map((card, index) => (
              <div
                key={index}
                className="vc-card"
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="vc-card-glow" />
                <div className="vc-card-icon">{card.icon}</div>
                <h3 className="vc-card-title">{card.title}</h3>
                <p className="vc-card-desc">{card.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}