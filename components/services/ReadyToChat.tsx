"use client";

import Link from "next/link";

export default function ReadyToChat() {
  return (
    <section style={{
      backgroundColor: "#1a56bb",
      padding: "80px 40px",
      textAlign: "center"
    }}>
      <h2 style={{
        fontSize: "clamp(28px, 4vw, 42px)",
        fontWeight: "800",
        color: "#ffffff",
        marginBottom: "20px",
        letterSpacing: "-0.3px"
      }}>
        Ready To Chat?
      </h2>
      <p style={{
        fontSize: "clamp(15px, 2vw, 17px)",
        color: "#e2e8f0",
        lineHeight: "1.8",
        maxWidth: "680px",
        margin: "0 auto 40px",
      }}>
        If you're looking to build a beneficial partnership with a management
        services provider you can rely on every time, please contact our
        friendly and responsive team.
      </p>
      <Link
        href="/contact"
        style={{
          display: "inline-block",
          padding: "16px 48px",
          backgroundColor: "transparent",
          color: "#ffffff",
          fontSize: "clamp(14px, 2vw, 16px)",
          fontWeight: "600",
          border: "2px solid #6abf4b",
          borderRadius: "999px",
          cursor: "pointer",
          textDecoration: "none",
          transition: "background-color 0.2s ease"
        }}
        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#6abf4b"}
        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "transparent"}
      >
        Get In Touch
      </Link>
    </section>
  );
}