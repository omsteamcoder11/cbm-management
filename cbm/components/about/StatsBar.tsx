'use client';

import React, { useEffect, useRef, useState } from 'react';

const stats = [
  {
    label: "Years of Experience",
    target: 21,
    format: (n: number) => `${n}+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        <path d="M28 42c0-10 6-18 12-20" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M20 46c0-14 9-26 20-26s20 12 20 26c0 5-1 9-4 13" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 46c0 5 1 9 4 13" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M32 46l4 5 9-10" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="40" y1="59" x2="40" y2="68" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round"/>
        <line x1="33" y1="68" x2="47" y2="68" stroke="url(#g1)" strokeWidth="3.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Jobs Completed",
    target: 130,
    format: (n: number) => `${n}k+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="30" r="18" stroke="url(#g2)" strokeWidth="3.5"/>
        <path d="M31 30l5 5 10-10" stroke="url(#g2)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 50l-8 16 10-4 5 7 5-15" stroke="url(#g2)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M52 50l8 16-10-4-5 7-5-15" stroke="url(#g2)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Sites Serviced",
    target: 8000,
    format: (n: number) => `${n >= 1000 ? (n/1000).toFixed(0)+'k' : n}+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g3" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        {/* Australia map outline */}
        <path d="M22 26 C20 20 24 14 30 13 C34 12 37 15 38 18 C40 13 46 11 52 14 C58 17 60 24 57 30 C55 34 53 37 55 43 C57 50 53 60 47 63 C43 65 39 61 37 57 C35 61 29 65 24 61 C18 57 19 49 23 43 C17 39 18 31 22 26Z" stroke="url(#g3)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Tasmania */}
        <path d="M38 68 C37 65 40 63 42 65 C44 67 42 70 40 70 C38 70 37 69 38 68Z" stroke="url(#g3)" strokeWidth="2.5" strokeLinecap="round"/>
        {/* Pin */}
        <circle cx="38" cy="36" r="4" stroke="url(#g3)" strokeWidth="3"/>
        <path d="M38 40 l0 5" stroke="url(#g3)" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Service Providers",
    target: 6500,
    format: (n: number) => `${n >= 1000 ? (n/1000).toFixed(1)+'k' : n}+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g4" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        {/* Left hand */}
        <path d="M14 46 L24 36 L32 40" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Right hand */}
        <path d="M66 46 L56 36 L48 40" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Clasped middle */}
        <path d="M32 40 C34 44 38 46 40 46 C42 46 46 44 48 40" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round"/>
        <path d="M28 44 C30 50 35 54 40 54 C45 54 50 50 52 44" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Fingers left */}
        <path d="M14 46 C12 50 14 56 18 56 C22 56 24 52 24 48" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round"/>
        {/* Fingers right */}
        <path d="M66 46 C68 50 66 56 62 56 C58 56 56 52 56 48" stroke="url(#g4)" strokeWidth="3.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Safety Checks Completed",
    target: 200,
    format: (n: number) => `${n}k+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g5" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        <path d="M40 10 L16 20 V38 C16 52 26 64 40 68 C54 64 64 52 64 38 V20 L40 10Z" stroke="url(#g5)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="30" y="38" width="20" height="16" rx="3" stroke="url(#g5)" strokeWidth="3.5"/>
        <path d="M34 38 V33 C34 30 36 28 40 28 C44 28 46 30 46 33 V38" stroke="url(#g5)" strokeWidth="3.5" strokeLinecap="round"/>
        <circle cx="40" cy="46" r="2.5" fill="url(#g5)"/>
      </svg>
    ),
  },
  {
    label: "Inductions Verified",
    target: 20,
    format: (n: number) => `${n}k+`,
    svg: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
        <defs>
          <linearGradient id="g6" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a7a4a"/>
            <stop offset="100%" stopColor="#1e3a8a"/>
          </linearGradient>
        </defs>
        {/* Thumb up shape */}
        <path d="M30 58 H22 C20 58 18 56 18 54 V42 C18 40 20 38 22 38 H28" stroke="url(#g6)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 58 V40 L36 22 C37 19 40 18 42 20 C44 22 44 25 42 28 L38 38 H54 C57 38 59 40 59 43 L55 57 C54 59 52 60 50 60 H30 C29 60 28 59 28 58Z" stroke="url(#g6)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Sparkles */}
        <line x1="52" y1="12" x2="52" y2="20" stroke="url(#g6)" strokeWidth="3" strokeLinecap="round"/>
        <line x1="60" y1="17" x2="55" y2="22" stroke="url(#g6)" strokeWidth="3" strokeLinecap="round"/>
        <line x1="65" y1="27" x2="57" y2="27" stroke="url(#g6)" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function StatsBar() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const targets = [21, 130, 8000, 6500, 200, 20];
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const ease = 1 - Math.pow(1 - step / steps, 3);
      setCounts(targets.map(t => Math.floor(t * ease)));
      if (step >= steps) {
        setCounts(targets);
        clearInterval(timer);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isVisible]);

  const css = `
    .sb-section {
      background: #ffffff;
      padding: 80px 24px;
      position: relative;
      overflow: hidden;
    }
    @media (min-width: 768px) {
      .sb-section { padding: 100px 48px; }
    }
    .sb-inner {
      max-width: 1280px;
      margin: 0 auto;
    }
    .sb-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 48px 24px;
    }
    @media (min-width: 640px) {
      .sb-grid { grid-template-columns: repeat(3, 1fr); gap: 56px 32px; }
    }
    @media (min-width: 1024px) {
      .sb-grid { grid-template-columns: repeat(6, 1fr); gap: 8px; }
    }
    .sb-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 18px;
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
      position: relative;
    }
    .sb-card.visible {
      opacity: 1;
      transform: translateY(0);
    }
    @media (min-width: 1024px) {
      .sb-card:not(:last-child)::after {
        content: '';
        position: absolute;
        right: 0;
        top: 15%;
        bottom: 15%;
        width: 1px;
        background: linear-gradient(to bottom, transparent, #e2e8f0 40%, #e2e8f0 60%, transparent);
      }
    }
    .sb-icon {
      transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .sb-card:hover .sb-icon {
      transform: translateY(-8px) scale(1.1);
    }
    .sb-stat {
      font-size: clamp(30px, 3.5vw, 44px);
      font-weight: 800;
      color: #0f172a;
      line-height: 1;
      letter-spacing: -0.03em;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .sb-label {
      font-size: 14px;
      font-weight: 500;
      color: #64748b;
      line-height: 1.5;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
      max-width: 110px;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section ref={sectionRef} className="sb-section">
        <div className="sb-inner">
          <div className="sb-grid">
            {stats.map((item, i) => (
              <div
                key={item.label}
                className={`sb-card ${isVisible ? 'visible' : ''}`}
                style={{ transitionDelay: isVisible ? `${i * 0.09}s` : '0s' }}
              >
                <div className="sb-icon">{item.svg}</div>
                <div className="sb-stat">{item.format(counts[i])}</div>
                <div className="sb-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}