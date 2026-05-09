// src/components/about/BecomeContractorFeatures.tsx
import React from 'react';

export default function BecomeContractorFeatures() {
  const sectionStyle: React.CSSProperties = {
    backgroundColor: "#ffffff",
    padding: "60px 20px", // Reduced padding for mobile
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    // Mobile: 1 column | Desktop: 3 columns (handled via CSS variables or media queries)
    gap: "40px",
  };

  const cardStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    transition: "transform 0.3s ease",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "22px",
    fontWeight: "700",
    color: "#0a0a0a",
    margin: "0 0 16px",
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    letterSpacing: "-0.01em",
  };

  const textStyle: React.CSSProperties = {
    fontSize: "16px",
    lineHeight: "1.7",
    color: "#4b5563",
    margin: 0,
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
  };

  return (
    <section style={sectionStyle}>
      {/* 
          Standard inline styles don't support Media Queries well. 
          For a "Senior" approach, we inject a small style tag for the grid 
          logic to keep it clean and performant without extra libraries.
      */}
      <style>{`
        .features-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }
        @media (min-width: 768px) {
          .features-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 60px;
          }
        }
        .feature-card:hover {
          transform: translateY(-5px);
        }
      `}</style>

      <div className="features-grid" style={containerStyle}>
        
        {/* ── Card 1: Partner With Us ── */}
        <div className="feature-card" style={cardStyle}>
          <svg width="70" height="70" viewBox="0 0 100 100" fill="none" style={{ marginBottom: "24px" }}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <path d="M10 55 C10 55 15 45 22 42 L38 36 C40 35 43 36 43 39 L43 44" stroke="url(#g1)" strokeWidth="4" strokeLinecap="round" />
            <path d="M90 55 C90 55 85 45 78 42 L62 36 C60 35 57 36 57 39 L57 44" stroke="url(#g1)" strokeWidth="4" strokeLinecap="round" />
            <path d="M43 44 C43 44 46 48 50 48 C54 48 57 44 57 44 L60 52 C60 52 56 58 50 58 C44 58 40 52 40 52 Z" stroke="url(#g1)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M40 52 L32 65 C30 68 26 70 22 68 L14 62" stroke="url(#g1)" strokeWidth="4" />
            <path d="M60 52 L68 65 C70 68 74 70 78 68 L86 62" stroke="url(#g1)" strokeWidth="4" />
          </svg>
          <h3 style={titleStyle}>Partner With Us</h3>
          <p style={textStyle}>
            We&apos;re always looking for skilled candidates to join our huge
            network of trusted CBM service partners. You&apos;ll be supported
            by a passionate team who value what you do.
          </p>
        </div>

        {/* ── Card 2: Communication ── */}
        <div className="feature-card" style={cardStyle}>
          <svg width="70" height="70" viewBox="0 0 100 100" fill="none" style={{ marginBottom: "24px" }}>
            <defs>
              <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <path d="M15 20 Q15 12 23 12 L77 12 Q85 12 85 20 L85 58 Q85 66 77 66 L38 66 L22 80 L22 66 Q15 66 15 58 Z"
              stroke="url(#g2)" strokeWidth="4" strokeLinejoin="round" />
            <line x1="30" y1="32" x2="70" y2="32" stroke="url(#g2)" strokeWidth="4" strokeLinecap="round"/>
            <line x1="30" y1="44" x2="70" y2="44" stroke="url(#g2)" strokeWidth="4" strokeLinecap="round"/>
          </svg>
          <h3 style={titleStyle}>First-class Communication</h3>
          <p style={textStyle}>
            Speak to our friendly 24/7 call centre with one simple number. 
            Access real-time updates and job tracking via our dedicated mobile app.
          </p>
        </div>

        {/* ── Card 3: Australia-wide ── */}
        <div className="feature-card" style={cardStyle}>
          <svg width="70" height="70" viewBox="0 0 100 100" fill="none" style={{ marginBottom: "24px" }}>
            <defs>
              <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1d4ed8" />
                <stop offset="100%" stopColor="#22c55e" />
              </linearGradient>
            </defs>
            <path d="M28 30 L22 28 L18 32 L20 38 L16 42 L18 48 L24 52 L22 58 L26 64 L32 66 L36 62 L40 66 L46 70 L52 68 L54 62 L60 58 L66 60 L72 56 L76 50 L74 44 L78 38 L76 32 L70 28 L64 26 L58 28 L54 24 L48 22 L42 24 L36 26 Z"
              stroke="url(#g3)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M46 76 L42 80 L46 84 L50 80 Z" stroke="url(#g3)" strokeWidth="3.5" />
          </svg>
          <h3 style={titleStyle}>Australia-wide Client Base</h3>
          <p style={textStyle}>
            Develop long-term relationships with national and local organisations. 
            CBM offers a spectrum of service requirements across the continent.
          </p>
        </div>

      </div>
    </section>
  );
}