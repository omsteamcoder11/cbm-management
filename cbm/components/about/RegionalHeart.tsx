'use client';

import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';

export default function RegionalHeart() {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setMousePos({ x, y });
  };

  const css = `
    .rh-section {
      font-family: 'DM Sans', sans-serif;
      background: #f8f7f4;
      position: relative;
      overflow: hidden;
      padding: 80px 24px;
    }
    @media (min-width: 1024px) {
      .rh-section { padding: 120px 48px; }
    }
    .rh-bg-orb-1 {
      position: absolute;
      top: -120px; right: -80px;
      width: 500px; height: 500px;
      background: radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
    }
    .rh-bg-orb-2 {
      position: absolute;
      bottom: -100px; left: -60px;
      width: 400px; height: 400px;
      background: radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%);
      border-radius: 50%;
      pointer-events: none;
    }
    .rh-inner {
      max-width: 1200px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1fr;
      gap: 56px;
      align-items: center;
    }
    @media (min-width: 1024px) {
      .rh-inner { grid-template-columns: 1fr 1fr; gap: 80px; }
    }
    .rh-image-wrap { position: relative; }
    .rh-image-scene { position: relative; perspective: 1000px; }
    .rh-image-tilt {
      transition: transform 0.1s ease-out;
      transform-style: preserve-3d;
    }
    .rh-image-frame {
      position: relative;
      border-radius: 4px 24px 4px 24px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.04), 0 20px 40px rgba(0,0,0,0.10), 0 40px 80px rgba(0,0,0,0.08);
    }
    .rh-image-frame img {
      width: 100%;
      height: 420px;
      object-fit: cover;
      display: block;
      transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    @media (min-width: 768px) {
      .rh-image-frame img { height: 540px; }
    }
    .rh-image-frame:hover img { transform: scale(1.04); }
    .rh-image-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(160deg, transparent 40%, rgba(10,20,50,0.45) 100%);
      pointer-events: none;
    }
    .rh-badge {
      position: absolute;
      bottom: -20px; right: 24px;
      background: #1a1a2e;
      color: white;
      padding: 16px 24px;
      border-radius: 2px 14px 2px 14px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.18);
      z-index: 10;
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 0.6s ease 0.8s, transform 0.6s ease 0.8s;
    }
    .rh-badge.visible { opacity: 1; transform: translateY(0); }
    .rh-badge-label {
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.5);
      margin-bottom: 2px;
    }
    .rh-badge-value {
      font-family: 'Fraunces', serif;
      font-size: 22px;
      font-weight: 700;
      color: #fff;
      line-height: 1;
    }
    .rh-corner-accent {
      position: absolute;
      top: -16px; left: -16px;
      width: 64px; height: 64px;
      border-top: 3px solid #2563eb;
      border-left: 3px solid #2563eb;
      border-radius: 4px 0 0 0;
      opacity: 0;
      transform: scale(0.7);
      transition: opacity 0.5s ease 0.4s, transform 0.5s ease 0.4s;
    }
    .rh-corner-accent.visible { opacity: 1; transform: scale(1); }
    .rh-stats {
      display: flex;
      margin-top: 28px;
      border-radius: 14px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    .rh-stat {
      flex: 1;
      background: white;
      padding: 18px 16px;
      text-align: center;
      border-right: 1px solid #f0ede8;
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .rh-stat:last-child { border-right: none; }
    .rh-stat.visible { opacity: 1; transform: translateY(0); }
    .rh-stat-num {
      font-family: 'Fraunces', serif;
      font-size: 26px;
      font-weight: 900;
      color: #1a1a2e;
      line-height: 1;
      display: block;
    }
    .rh-stat-label {
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #9ca3af;
      margin-top: 4px;
      display: block;
      font-weight: 500;
    }
    .rh-content { display: flex; flex-direction: column; }
    .rh-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: #2563eb;
      margin-bottom: 20px;
      opacity: 0;
      transform: translateX(-16px);
      transition: opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s;
    }
    .rh-eyebrow.visible { opacity: 1; transform: translateX(0); }
    .rh-eyebrow-dot {
      width: 6px; height: 6px;
      background: #2563eb;
      border-radius: 50%;
      display: inline-block;
      animation: pulse-dot 2s infinite;
    }
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.75); }
    }
    .rh-heading {
      font-family: 'Fraunces', serif;
      font-size: clamp(36px, 5vw, 58px);
      font-weight: 900;
      color: #1a1a2e;
      line-height: 1.05;
      margin-bottom: 32px;
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s;
    }
    .rh-heading.visible { opacity: 1; transform: translateY(0); }
    .rh-heading em { font-style: italic; color: #6b7280; font-weight: 300; }
    .rh-divider {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 28px;
      opacity: 0;
      transition: opacity 0.5s ease 0.35s;
    }
    .rh-divider.visible { opacity: 1; }
    .rh-divider-line {
      flex: 1;
      max-width: 48px;
      height: 2px;
      background: linear-gradient(90deg, #2563eb, transparent);
    }
    .rh-divider-text {
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #d1d5db;
      font-weight: 500;
    }
    .rh-body { display: flex; flex-direction: column; gap: 20px; margin-bottom: 28px; }
    .rh-para {
      font-size: 16px;
  line-height: 1.8;
  color: #1f2937;
  font-weight: 400;
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .rh-para strong { color: #1a1a2e; font-weight: 500; }
    .rh-para.visible { opacity: 1; transform: translateY(0); }
    .rh-para:nth-child(1) { transition-delay: 0.4s; }
    .rh-para:nth-child(2) { transition-delay: 0.52s; }
    .rh-para:nth-child(3) { transition-delay: 0.64s; }
    .rh-quote {
      position: relative;
      padding: 24px 28px;
      background: white;
      border-radius: 2px 16px 2px 16px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.06);
      margin-bottom: 36px;
      opacity: 0;
      transform: translateY(14px);
      transition: opacity 0.6s ease 0.72s, transform 0.6s ease 0.72s;
    }
    .rh-quote.visible { opacity: 1; transform: translateY(0); }
    .rh-quote::before {
      content: '"';
      font-family: 'Fraunces', serif;
      font-size: 72px;
      font-weight: 900;
      color: #e5e7eb;
      position: absolute;
      top: -8px; left: 16px;
      line-height: 1;
      pointer-events: none;
    }
    .rh-quote p {
      /* AFTER */
.rh-quote p {
  font-family: 'Fraunces', serif;
  font-style: italic;
  font-size: 17px;
  font-weight: 400;
  color: #1f2937;
      line-height: 1.65;
      position: relative;
      z-index: 1;
      margin: 0;
    }
    .rh-cta {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #1a1a2e;
      cursor: pointer;
      position: relative;
      text-decoration: none;
      width: fit-content;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.5s ease 0.9s, transform 0.5s ease 0.9s, color 0.3s ease;
    }
    .rh-cta.visible { opacity: 1; transform: translateY(0); }
    .rh-cta::after {
      content: '';
      position: absolute;
      bottom: -3px; left: 0; right: 44px;
      height: 1.5px;
      background: #2563eb;
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    }
    .rh-cta:hover { color: #2563eb; }
    .rh-cta:hover::after { transform: scaleX(1); }
    .rh-cta-icon {
      width: 32px; height: 32px;
      background: #2563eb;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s ease, background 0.3s ease;
      flex-shrink: 0;
    }
    .rh-cta:hover .rh-cta-icon { transform: translateX(5px); background: #1d4ed8; }
  `;

  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,700;0,900;1,300;1,700&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section ref={sectionRef} className="rh-section">
        <div className="rh-bg-orb-1" />
        <div className="rh-bg-orb-2" />

        <div className="rh-inner">

          {/* IMAGE COLUMN */}
          <div className="rh-image-wrap">
            <div className="rh-image-scene" ref={imageRef} onMouseMove={handleMouseMove}
              onMouseLeave={() => setMousePos({ x: 0, y: 0 })}>
              <div
                className="rh-image-tilt"
                style={{ transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)` }}
              >
                <div className={`rh-corner-accent ${isVisible ? 'visible' : ''}`} />
                <div className="rh-image-frame">
                  <img src="/images/founders.webp" alt="John and Maree Richards — CBM Founders" />
                  <div className="rh-image-overlay" />
                </div>
                <div className={`rh-badge ${isVisible ? 'visible' : ''}`}>
                  <div className="rh-badge-label">Founded</div>
                  <div className="rh-badge-value">Tamworth, 2004</div>
                </div>
              </div>
            </div>

            <div className="rh-stats">
              {[
                { num: '2004', label: 'Est. Year' },
                { num: '1000+', label: 'Providers' },
                { num: 'National', label: 'Network' },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={`rh-stat ${isVisible ? 'visible' : ''}`}
                  style={{ transitionDelay: isVisible ? `${0.6 + i * 0.1}s` : '0s' }}
                >
                  <span className="rh-stat-num">{s.num}</span>
                  <span className="rh-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* TEXT COLUMN */}
          <div className="rh-content">
            <div className={`rh-eyebrow ${isVisible ? 'visible' : ''}`}>
              <span className="rh-eyebrow-dot" />
              Our Story
            </div>

            <h2 className={`rh-heading ${isVisible ? 'visible' : ''}`}>
              Regional Heart,<br />
              <em>National Network</em>
            </h2>

            <div className={`rh-divider ${isVisible ? 'visible' : ''}`}>
              <div className="rh-divider-line" />
              <span className="rh-divider-text">Est. Tamworth, NSW — 2004</span>
            </div>

            <div className="rh-body">
              <p className={`rh-para ${isVisible ? 'visible' : ''}`}>
                In 2004, <strong>John and Maree Richards</strong> were feeling frustrated with the
                Facility Services companies they encountered in the industry. They believed they
                could create a company that did not yet exist — one that would put a{' '}
                <strong>premium on relationships, communication, WHS and local communities.</strong>{' '}
                And so, they founded CBM Facilities Group in Tamworth, NSW.
              </p>
              <p className={`rh-para ${isVisible ? 'visible' : ''}`}>
                CBM had a clear vision and were determined to make it a reality, expanding from a
                small local operation to a <strong>national network of thousands of qualified trade
                service providers.</strong> They grew with demand for local services in different
                towns and cities around Australia.
              </p>
              <p className={`rh-para ${isVisible ? 'visible' : ''}`}>
                As CBM continued to grow, the team never lost sight of their values — ensuring
                flexible and tailored solutions to a diverse client base while maintaining{' '}
                <strong>rigorous quality, safety, and risk assurance processes.</strong>
              </p>
            </div>

            <div className={`rh-quote ${isVisible ? 'visible' : ''}`}>
              <p>
                We never lost sight of our values, ensuring flexible and tailored solutions
                while maintaining rigorous quality, safety, and risk assurance processes.
              </p>
            </div>

            <a className={`rh-cta ${isVisible ? 'visible' : ''}`} href="#">
              Learn More About Our Journey
              <span className="rh-cta-icon">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
          </div>

        </div>
      </section>
    </>
  );
}