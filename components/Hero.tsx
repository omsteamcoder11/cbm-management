"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);

  useEffect(() => {
    setLoaded(true);
    
    const handleScroll = () => {
      // Show "Up" arrow after scrolling past the hero
      setShowScrollUp(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollDown = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <style>{`
        .hero-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 80px 0;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          background-image: url('/images/mainbg.webp');
          background-size: cover;
          background-position: center;
          transition: opacity 1.5s ease-in-out;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            to right,
            rgba(0,0,0,0.7) 0%,
            rgba(0,0,0,0.3) 50%,
            transparent 100%
          );
        }

        .hero-inner {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
        }

        .hero-flex {
          display: flex;
          align-items: stretch;
        }

        .hero-green-line {
          width: 4px;
          background: #8dc63f;
          border-radius: 2px;
          flex-shrink: 0;
        }

        .hero-text {
          padding-left: 28px;
          max-width: 650px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .hero-heading {
          color: #fff;
          font-size: clamp(32px, 5vw, 62px);
          font-weight: 800;
          line-height: 1.1;
          margin: 0 0 20px 0;
          text-shadow: 0 2px 10px rgba(0,0,0,0.3);
        }

        .hero-para {
          color: #fff;
          font-size: clamp(15px, 1.2vw, 18px);
          line-height: 1.6;
          font-weight: 400;
          margin: 0 0 35px 0;
          max-width: 520px;
          opacity: 0.95;
        }

        .hero-btns {
          display: flex;
          gap: 16px;
          align-items: center;
        }

        .hero-btn-primary {
          background: #1263ab;
          color: #fff;
          padding: 14px 34px;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .hero-btn-outline {
          border: 2px solid #fff;
          color: #fff;
          padding: 12px 32px;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        /* ── THIN GREEN ARROW (BOTTOM RIGHT) ── */
        .scroll-indicator-right {
          position: absolute;
          bottom: 40px;
          right: 40px; /* Positioned on the right side */
          z-index: 20;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }

        .scroll-indicator-right:hover {
          transform: translateY(8px);
        }

        .arrow-icon-thin {
          width: 40px; 
          height: 50px;
          stroke: #8dc63f;
          stroke-width: 1.5; /* Exact thinness from reference */
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
          filter: drop-shadow(0 1px 3px rgba(0,0,0,0.5));
          animation: arrowBounce 2s infinite;
        }

        /* Back to Top Button (Green Box Style) */
        .back-to-top-green {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 99;
          background: #8dc63f;
          width: 45px;
          height: 45px;
          border-radius: 8px;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          transition: all 0.3s ease;
        }

        .back-to-top-green svg {
          width: 22px;
          height: 22px;
          stroke: #fff;
          stroke-width: 3;
          fill: none;
        }

        @keyframes arrowBounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        /* ── MOBILE OPTIMIZATION ── */
        @media (max-width: 768px) {
          .hero-section { 
            padding: 120px 0; 
            text-align: center; 
          }
          .hero-flex { 
            flex-direction: column; 
            align-items: center; 
          }
          .hero-green-line { 
            width: 60px; 
            height: 4px; 
            margin-bottom: 25px; 
          }
          .hero-text { 
            padding-left: 0; 
            align-items: center; 
          }
          .hero-btns { 
            flex-direction: column; 
            width: 100%; 
            max-width: 300px; 
          }
          .hero-btn-primary, .hero-btn-outline { 
            width: 100%; 
          }
          
          /* Ensuring arrow is visible on mobile bottom-right */
          .scroll-indicator-right {
            bottom: 20px;
            right: 20px;
          }
          .arrow-icon-thin {
            width: 30px;
            height: 40px;
          }
        }
      `}</style>

      <section className="hero-section">
        <div className="hero-bg" style={{ opacity: loaded ? 1 : 0 }} />
        <div className="hero-overlay" />

        <div className="hero-inner">
          <div className="hero-flex">
            <div className="hero-green-line" />

            <div className="hero-text">
              <h1 className="hero-heading">Your Central Hub!</h1>
              <p className="hero-para">
                Seamlessly connecting organisations with grass roots service
                providers, harnessing our experienced team and cutting edge
                technology to ensure safe, quality and reliable facility
                services and maintenance solutions!
              </p>

              <div className="hero-btns">
                <Link href="/services" className="hero-btn-primary">
                  Our Services
                </Link>
                <a
                  href="/contact"
                  className="hero-btn-outline"
                  onClick={(e) => {
                    const contact = document.getElementById("contact-section");
                    if (contact) {
                      e.preventDefault();
                      contact.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* THIN GREEN ARROW - BOTTOM RIGHT */}
        <button className="scroll-indicator-right" onClick={scrollDown} aria-label="Scroll Down">
          <svg className="arrow-icon-thin" viewBox="0 0 24 24">
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </button>
      </section>

      {/* Back to Top Button */}
      <button 
        className="back-to-top-green" 
        onClick={scrollUp}
        style={{ 
          opacity: showScrollUp ? 1 : 0, 
          visibility: showScrollUp ? 'visible' : 'hidden',
          transform: showScrollUp ? 'scale(1)' : 'scale(0.8)'
        }}
        aria-label="Back to top"
      >
        <svg viewBox="0 0 24 24">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  );
}