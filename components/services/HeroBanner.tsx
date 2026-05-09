export default function HeroBanner({
  title,
  imageSrc,
  imageAlt,
}: {
  title: string;
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "420px",
      overflow: "hidden",
      background: "#0d1b2a",
    }}>
      <img
        src={imageSrc}
        alt={imageAlt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 40%",
          display: "block",
          filter: "brightness(1.08) saturate(1.1)",
        }}
      />
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.6) 100%)",
      }} />
      <div style={{
        position: "absolute",
        bottom: "48px",
        left: "48px",
        display: "flex",
        alignItems: "center",
        gap: "16px",
      }}>
        <span style={{
          display: "block",
          width: "4px",
          height: "56px",
          background: "#6abf4b",
          borderRadius: "2px",
          flexShrink: 0,
        }} />
        <h1 style={{
          fontSize: "clamp(1.8rem, 3.5vw, 2.75rem)",
          fontWeight: 800,
          color: "#ffffff",
          margin: 0,
          lineHeight: 1.15,
          fontFamily: "Arial Black, Arial, sans-serif",
          textShadow: "0 2px 12px rgba(0,0,0,0.3)",
        }}>
          {title}
        </h1>
      </div>
    </section>
  );
}