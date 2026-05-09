"use client";

import React, { useState, useEffect } from "react";

export default function SafetyCultureSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 992);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section style={{ 
      backgroundColor: "#ffffff", 
      padding: isMobile ? "60px 20px" : "80px 80px",
      overflow: "hidden" 
    }}>
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        display: "flex",
        // Mobile: Image on top, Text on bottom. Desktop: Text Left, Image Right.
        flexDirection: isMobile ? "column-reverse" : "row",
        alignItems: "center",
        gap: isMobile ? "40px" : "80px",
      }}>

        {/* Text Content */}
        <div style={{ 
          flex: "1",
          textAlign: isMobile ? "center" : "left" 
        }}>
          <h2 style={{
            fontSize: isMobile ? "32px" : "40px",
            fontWeight: "900",
            color: "#111827",
            margin: "0 0 20px",
            lineHeight: "1.2",
          }}>
            Safety <span style={{ color: "#6abf4b" }}>Culture</span>
          </h2>
          <p style={{
            color: "#4b5563",
            fontSize: "18px",
            lineHeight: "1.8",
            fontStyle: "italic",
            margin: 0,
            maxWidth: isMobile ? "100%" : "550px"
          }}>
            With unwavering dedication, we ensure a safe and secure environment for all!
          </p>
        </div>

        {/* Image Right - Slanted with NO rounded corners */}
        <div style={{
          flex: "1.2",
          width: "100%",
          position: "relative",
          // Angled slant on the left side for desktop to match "Our Mission" style
          clipPath: isMobile 
            ? "none" 
            : "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          borderRadius: "0px", // Removed rounded corners
        }}>
          <img
            // Updated to matching image from your project files
            src="/images/quality-safety-hero.webp" 
            alt="Safety Culture"
            style={{
              width: "100%",
              height: isMobile ? "300px" : "480px",
              objectFit: "cover",
              display: "block",
              borderRadius: "0px", // Removed rounded corners
            }}
            onError={(e) => {
              console.error("Image not found at /images/quality-safety-hero.webp");
            }}
          />
        </div>

      </div>
    </section>
  );
}