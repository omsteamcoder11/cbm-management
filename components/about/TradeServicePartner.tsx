"use client";
import React from "react";
import Image from "next/image";

export default function TradeServicePartner() {
  return (
    <section style={{ backgroundColor: "#ffffff", padding: "80px 20px" }}>
      <style>{`
        .partner-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 60px;
          align-items: center;
        }

        .partner-image-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1.4 / 1; /* Matches the wide aspect ratio in your image */
          overflow: hidden;
          border-radius: 4px;
        }

        .custom-list {
          margin: 0;
          padding-left: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .custom-list li {
          position: relative;
          padding-left: 25px;
          line-height: 1.6;
        }

        /* Recreating the bullet style from the image */
        .custom-list li::before {
          content: "•";
          position: absolute;
          left: 0;
          font-weight: bold;
          color: #000000;
        }

        @media (min-width: 992px) {
          .partner-container {
            grid-template-columns: 1fr 1fr;
            gap: 80px;
          }
        }
      `}</style>

      <div className="partner-container">
        {/* ── Left: Content ── */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <h2
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              fontWeight: "700",
              color: "#000000",
              margin: "0 0 32px",
              lineHeight: "1.2",
              letterSpacing: "-0.01em",
            }}
          >
            What do you need to become a CBM Trade Service Partner?
          </h2>

          <div
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "18px",
              lineHeight: "1.7",
              color: "#000000", // High contrast black
            }}
          >
            <p style={{ margin: "0 0 24px" }}>
              If you and your business are held in good regard in your community, 
              CBM is interested in starting a business partnership with you.
            </p>

            <p style={{ margin: "0 0 16px" }}>
              We require CBM Trade Service Partners to:
            </p>

            <ul className="custom-list">
              <li>Hold the appropriate trade licences for the work they carry out</li>
              <li>Have current Public Liability Insurance of at least $10,000,000</li>
              <li>Have Workers Compensation Insurance that covers every member of the business’ workforce</li>
              <li>Have a WHS Management system and use safe work practices in all areas of your business</li>
            </ul>
          </div>
        </div>

        {/* ── Right: Image ── */}
        <div className="partner-image-wrapper">
          <Image
            src="/images/why cbm.webp"
            alt="CBM Technician working"
            fill
            sizes="(max-width: 991px) 100vw, 50vw"
            priority
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        </div>
      </div>
    </section>
  );
}