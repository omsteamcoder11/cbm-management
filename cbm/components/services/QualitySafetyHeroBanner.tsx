export default function QualitySafetyHeroBanner() {
  return (
    <section style={{
      position: "relative",
      height: "520px",
      width: "100%",
      overflow: "hidden",
    }}>
      {/* Background Image */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url('/images/quality-safety-hero.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }} />

      {/* Dark overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 100%)",
      }} />

      {/* Title bottom left with green bar */}
      <div style={{
        position: "absolute",
        bottom: "40px",
        left: "clamp(24px, 5vw, 64px)",
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}>
        <div style={{
          width: "4px",
          height: "56px",
          backgroundColor: "#6abf4b",
          borderRadius: "999px",
          flexShrink: 0,
        }} />
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 64px)",
          fontWeight: "900",
          color: "#ffffff",
          letterSpacing: "-0.5px",
          margin: 0,
          lineHeight: 1.1,
        }}>
          Quality, Safety & Risk Management
        </h1>
      </div>
    </section>
  );
}