"use client";

import React from "react";

const values = [
  {
    icon: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "72px", height: "72px" }}>
        <circle cx="50" cy="42" r="28" stroke="url(#g1)" strokeWidth="4"/>
        <circle cx="50" cy="42" r="18" stroke="url(#g1)" strokeWidth="4"/>
        <circle cx="50" cy="42" r="8" fill="url(#g1)"/>
        <path d="M50 14 L54 26 L68 26 L57 34 L61 46 L50 38 L39 46 L43 34 L32 26 L46 26 Z" fill="url(#g1)" opacity="0.5"/>
        <path d="M30 72 Q50 62 70 72" stroke="url(#g1)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M24 80 Q50 68 76 80" stroke="url(#g1)" strokeWidth="3" strokeLinecap="round"/>
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6abf4b"/>
            <stop offset="100%" stopColor="#0ea5e9"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Connecting for Success",
    desc: "We forge strong bonds with trusted partners, leading to excellence!",
  },
  {
    icon: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "72px", height: "72px" }}>
        <path d="M30 65 C20 55 20 35 35 25 C50 15 70 25 70 42 C70 52 63 60 58 65 L58 75 L42 75 L42 65 Z" stroke="url(#g2)" strokeWidth="4" strokeLinejoin="round"/>
        <line x1="42" y1="78" x2="58" y2="78" stroke="url(#g2)" strokeWidth="4" strokeLinecap="round"/>
        <line x1="44" y1="84" x2="56" y2="84" stroke="url(#g2)" strokeWidth="4" strokeLinecap="round"/>
        <line x1="50" y1="15" x2="50" y2="8" stroke="url(#g2)" strokeWidth="3" strokeLinecap="round"/>
        <line x1="25" y1="25" x2="20" y2="20" stroke="url(#g2)" strokeWidth="3" strokeLinecap="round"/>
        <line x1="75" y1="25" x2="80" y2="20" stroke="url(#g2)" strokeWidth="3" strokeLinecap="round"/>
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6abf4b"/>
            <stop offset="100%" stopColor="#0ea5e9"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Resourceful Innovation",
    desc: "We embrace innovation, focusing on creative solutions to surpass expectations!",
  },
  {
    icon: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "72px", height: "72px" }}>
        <circle cx="34" cy="32" r="12" stroke="url(#g3)" strokeWidth="4"/>
        <circle cx="66" cy="32" r="12" stroke="url(#g3)" strokeWidth="4"/>
        <path d="M10 80 C10 62 20 52 34 52" stroke="url(#g3)" strokeWidth="4" strokeLinecap="round"/>
        <path d="M66 52 C80 52 90 62 90 80" stroke="url(#g3)" strokeWidth="4" strokeLinecap="round"/>
        <path d="M34 52 C34 52 42 58 50 58 C58 58 66 52 66 52" stroke="url(#g3)" strokeWidth="4" strokeLinecap="round"/>
        <path d="M38 80 L50 70 L62 80" stroke="url(#g3)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="72" cy="22" r="5" fill="url(#g3)" opacity="0.5"/>
        <defs>
          <linearGradient id="g3" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6abf4b"/>
            <stop offset="100%" stopColor="#0ea5e9"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Team Collaboration",
    desc: "Together, we achieve greatness, valuing every contribution along the way!",
  },
  {
    icon: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "72px", height: "72px" }}>
        <path d="M50 15 L75 28 L75 55 C75 68 64 78 50 83 C36 78 25 68 25 55 L25 28 Z" stroke="url(#g4)" strokeWidth="4" strokeLinejoin="round"/>
        <rect x="40" y="42" width="20" height="16" rx="3" stroke="url(#g4)" strokeWidth="3"/>
        <path d="M44 42 L44 38 C44 34 56 34 56 38 L56 42" stroke="url(#g4)" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="50" cy="50" r="2" fill="url(#g4)"/>
        <defs>
          <linearGradient id="g4" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6abf4b"/>
            <stop offset="100%" stopColor="#0ea5e9"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: "Seamless Communication",
    desc: "Our open communication builds trust and fuels success while our technology ensures a seamless user experience!",
  },
];

export default function ValuesSection() {
  return (
    <section style={{ 
      backgroundColor: "#f0f0eb", 
      padding: "clamp(60px, 8vw, 100px) clamp(20px, 5vw, 80px)" 
    }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 72px)" }}>
          <h2 style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: "900",
            color: "#111827",
            margin: "0 0 16px",
            lineHeight: "1.1",
          }}>
            Our <span style={{ color: "#6abf4b" }}>Values</span>
          </h2>
        </div>

        {/* Responsive Grid */}
        <div style={{
          display: "grid",
          // Perfect Responsiveness: 1 column on small screens, 2 columns when space allows (min 350px per card)
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))",
          gap: "clamp(40px, 5vw, 80px)",
        }}>
          {values.map((val, i) => (
            <div key={i} style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              // Centers items on very small mobile screens for better aesthetics
              alignItems: "flex-start",
            }}>
              <div style={{ flexShrink: 0 }}>
                {val.icon}
              </div>
              <h3 style={{
                fontSize: "20px",
                fontWeight: "800",
                color: "#111827",
                margin: 0,
              }}>
                {val.title}
              </h3>
              <p style={{
                color: "#6b7280",
                fontSize: "16px",
                lineHeight: "1.8",
                margin: 0,
              }}>
                {val.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}