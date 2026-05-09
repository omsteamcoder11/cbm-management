export default function CaseStudiesHeroBanner() {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "520px",
      overflow: "hidden",
      background: "#0d1b2a",
    }}>
      <img
        src="/images/case-studies-hero.webp"
        alt="Case Studies"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          display: "block",
          filter: "brightness(1.1) saturate(1.2)",
        }}
      />
      {/* Dark overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)",
      }} />
      {/* Title */}
      <div style={{
        position: "absolute",
        bottom: "48px",
        left: "64px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}>
        <div style={{
          width: "4px",
          height: "60px",
          backgroundColor: "#6abf4b",
          borderRadius: "999px",
        }} />
        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 900,
          color: "#ffffff",
          margin: 0,
          lineHeight: 1.1,
          fontFamily: "Arial Black, Arial, sans-serif",
          textShadow: "0 2px 12px rgba(0,0,0,0.3)",
        }}>
          Case Studies
        </h1>
      </div>
    </section>
  );
}