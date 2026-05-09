"use client";

import React, { useState, useEffect } from "react";

export default function CommunitySection() {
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
        // Desktop: Image Left, Text Right. Mobile: Image Top, Text Bottom.
        flexDirection: isMobile ? "column" : "row",
        alignItems: "center",
        gap: isMobile ? "40px" : "80px",
      }}>

        {/* Image Left - Slanted with NO rounded corners */}
        <div style={{
          flex: "1",
          width: "100%",
          position: "relative",
          // Angled slant on the right side for desktop, flat for mobile
          clipPath: isMobile 
            ? "none" 
            : "polygon(0 0, 85% 0, 100% 100%, 0% 100%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
          borderRadius: "0px", // Removed rounded corners
        }}>
          <img
            src="/images/community.webp"
            alt="Community Empowerment"
            style={{
              width: "100%",
              height: isMobile ? "300px" : "480px",
              objectFit: "cover",
              display: "block",
              borderRadius: "0px", // Removed rounded corners
            }}
          />
        </div>

        {/* Text Right */}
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
            Community <span style={{ color: "#6abf4b" }}>Empowerment</span>
          </h2>
          <p style={{
            color: "#4b5563",
            fontSize: "18px",
            lineHeight: "1.8",
            fontStyle: "italic",
            margin: 0,
            maxWidth: isMobile ? "100%" : "550px"
          }}>
            We're passionate about uplifting local communities and businesses,
            fostering growth and prosperity!
          </p>
        </div>

      </div>
    </section>
  );
}