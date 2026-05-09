"use client";
import React from "react";
import Image from "next/image";

export default function PaidOnTime() {
  return (
    <section style={{ backgroundColor: "#ffffff", padding: "60px 20px" }}>
      <style>{`
        .paid-container {
          max-width: 1300px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          align-items: center;
        }

        .image-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 5 / 4;
          overflow: hidden;
          /* Responsive clip-path */
          clip-path: polygon(0 0, 100% 0, 96% 100%, 0 100%);
        }

        .content-block {
          padding: 0 10px;
        }

        @media (min-width: 992px) {
          .paid-container {
            grid-template-columns: 45fr 55fr;
            gap: 80px;
          }
          .image-wrapper {
            clip-path: polygon(0 0, 100% 0, 88% 100%, 0 100%);
          }
          .content-block {
            padding: 0;
          }
        }
      `}</style>

      <div className="paid-container">
        {/* ── Left: Image Side ── */}
        <div className="image-wrapper">
          <Image
            // Updated to the exact filename from your latest screenshot
            src="/images/paid on time.webp" 
            alt="Ensuring contractors are paid on time"
            fill
            sizes="(max-width: 991px) 100vw, 45vw"
            priority
            style={{
              objectFit: "cover",
              objectPosition: "center",
              filter: "brightness(1.05) contrast(1.05)",
            }}
          />
        </div>

        {/* ── Right: Content Side ── */}
        <div className="content-block">
          <h2
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "clamp(2.2rem, 4vw, 3rem)",
              fontWeight: "800",
              color: "#000000", // Sharp, bright black
              margin: "0 0 24px",
              lineHeight: "1.1",
              letterSpacing: "-0.02em",
            }}
          >
            Paid On Time
          </h2>

          <div
            style={{
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontSize: "18px",
              lineHeight: "1.8",
              color: "#000000", // Maximum contrast black text
            }}
          >
            <p style={{ margin: "0 0 20px" }}>
              There are many advantages to being part of the CBM network. Better
              yet, we understand how frustrating it is to chase payments for
              jobs. We value you, your work, and ensure <strong>prompt payments</strong> of
              accounts.
            </p>

            <p style={{ margin: 0 }}>
              This is a core pillar of how we build better working relationships
              and mutually beneficial, long-lasting partnerships with our
              contractors across Australia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}