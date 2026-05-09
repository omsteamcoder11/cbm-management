"use client";

import React, { useState, useEffect } from "react";

export default function VisionMissionValues() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section style={{ backgroundColor: "#ffffff", overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          // CRITICAL: Switches from side-by-side to stacked
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          gap: isMobile ? "30px" : "80px",
          padding: isMobile ? "40px 20px" : "80px 80px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* IMAGE BOX */}
        <div
          style={{
            flex: "1",
            width: "100%", // Ensures it doesn't shrink on mobile
            position: "relative",
            // Removes the slant on mobile for a cleaner look
            clipPath: isMobile 
              ? "none" 
              : "polygon(0 0, 100% 0, 85% 100%, 0% 100%)",
          }}
        >
          <img
            src="/images/cbm/contractor.webp"
            alt="Our Vision"
            style={{
              width: "100%",
              height: isMobile ? "250px" : "450px", // Shorter on mobile
              objectFit: "cover",
              display: "block",
              borderRadius: isMobile ? "8px" : "0", // Optional: rounded corners on mobile
            }}
          />
        </div>

        {/* TEXT BOX */}
        <div
          style={{
            flex: "1",
            textAlign: isMobile ? "center" : "left",
            padding: isMobile ? "0 10px" : "0",
          }}
        >
          <span
            style={{
              color: "#6abf4b",
              fontWeight: "600",
              fontSize: "13px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "10px",
            }}
          >
            What Drives Us
          </span>
          <h2
            style={{
              fontSize: isMobile ? "32px" : "48px",
              fontWeight: "900",
              color: "#111827",
              margin: "0 0 20px",
              lineHeight: "1.2",
            }}
          >
            Our <span style={{ color: "#6abf4b" }}>Vision</span>
          </h2>
          <p
            style={{
              color: "#4b5563",
              fontSize: "18px",
              lineHeight: "1.8",
              fontStyle: "italic",
              maxWidth: isMobile ? "100%" : "500px",
              margin: isMobile ? "0 auto" : "0",
            }}
          >
            Connecting organisations, tradespeople, and communities through a
            trusted marketplace!
          </p>
        </div>
      </div>
    </section>
  );
}