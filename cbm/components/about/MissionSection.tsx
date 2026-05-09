"use client";

import React, { useState, useEffect } from "react";

export default function MissionSection() {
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
          // Row on desktop, Column-reverse on mobile so text stays centered/top
          flexDirection: isMobile ? "column-reverse" : "row",
          alignItems: "center",
          gap: isMobile ? "40px" : "80px",
          padding: isMobile ? "60px 20px" : "100px 80px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* TEXT CONTENT (LEFT) */}
        <div
          style={{
            flex: "1",
            textAlign: isMobile ? "center" : "left",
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
              fontSize: isMobile ? "36px" : "48px",
              fontWeight: "900",
              color: "#111827",
              margin: "0 0 20px",
              lineHeight: "1.1",
            }}
          >
            Our <span style={{ color: "#6abf4b" }}>Mission</span>
          </h2>
          <p
            style={{
              color: "#4b5563",
              fontSize: "18px",
              lineHeight: "1.8",
              fontStyle: "italic",
              maxWidth: isMobile ? "100%" : "540px",
              margin: isMobile ? "0 auto" : "0",
            }}
          >
            CBM serves as a dynamic central hub, seamlessly connecting
            organisations with grassroots service providers, powered by great people
            and smart technology, we ensure safe, quality, and reliable facility
            services and maintenance solutions!
          </p>
        </div>

        {/* IMAGE CONTENT (RIGHT) */}
        <div
          style={{
            flex: "1.2",
            width: "100%",
            position: "relative",
            // Slanted left edge for desktop, square for mobile
            clipPath: isMobile 
              ? "none" 
              : "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.1)",
            borderRadius: "0px", // Ensured no rounded corners
            overflow: "hidden"
          }}
        >
          <img
            src="/images/mision.webp" 
            alt="Our Mission"
            style={{
              width: "100%",
              height: isMobile ? "300px" : "500px",
              objectFit: "cover",
              display: "block",
              borderRadius: "0px", // Ensured no rounded corners on the image itself
            }}
            onError={(e) => {
              console.error("Image not found at /images/mision.webp");
            }}
          />
        </div>
      </div>
    </section>
  );
}