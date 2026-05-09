"use client";

import { useEffect, useState } from "react";

interface PageHeroProps {
  title: string;
  backgroundImage?: string;
}

export default function PageHero({
  title,
  backgroundImage = "/images/services-bg.webp",
}: PageHeroProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <style>{`
        .page-hero-section {
          position: relative;
          width: 100%;
          height: 55vh;
          min-height: 380px;
          max-height: 600px;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
        }
        .page-hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          background-size: cover;
          background-position: center center;
          transition: opacity 1.2s ease-in-out;
        }
        .page-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.45) 0%,
            rgba(0,0,0,0.35) 50%,
            rgba(0,0,0,0.60) 100%
          );
        }
        .page-hero-inner {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 52px 52px;
        }
        .page-hero-flex {
          display: flex;
          align-items: stretch;
        }
        .page-hero-green-line {
          width: 3px;
          min-height: 70px;
          background: #8dc63f;
          border-radius: 2px;
          flex-shrink: 0;
          align-self: stretch;
        }
        .page-hero-title {
          color: #fff;
          font-size: clamp(36px, 5vw, 64px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.02em;
          margin: 0;
          padding-left: 22px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.4);
          white-space: nowrap;
        }

        /* TABLET */
        @media (max-width: 1024px) {
          .page-hero-inner { padding: 0 36px 42px; }
          .page-hero-title { font-size: 48px; }
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .page-hero-section { height: 45vh; min-height: 260px; }
          .page-hero-inner { padding: 0 22px 32px; }
          .page-hero-green-line { min-height: 50px; }
          .page-hero-title {
            font-size: 36px;
            padding-left: 16px;
            white-space: normal;
          }
        }

        /* SMALL MOBILE */
        @media (max-width: 480px) {
          .page-hero-section { height: 40vh; min-height: 220px; }
          .page-hero-inner { padding: 0 16px 26px; }
          .page-hero-green-line { min-height: 42px; }
          .page-hero-title { font-size: 28px; }
        }
      `}</style>

      <section className="page-hero-section">
        <div
          className="page-hero-bg"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
            opacity: loaded ? 1 : 0,
          }}
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-inner">
          <div className="page-hero-flex">
            <div className="page-hero-green-line" />
            <h1 className="page-hero-title">{title}</h1>
          </div>
        </div>
      </section>
    </>
  );
}