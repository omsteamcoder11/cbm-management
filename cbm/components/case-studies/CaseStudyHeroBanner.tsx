export default function CaseStudyHeroBanner({
  title,
  tags,
  imageSrc,
  imageAlt,
}: {
  title: string;
  tags: { label: string }[];
  imageSrc: string;
  imageAlt: string;
}) {
  return (
    <section style={{
      position: "relative",
      width: "100%",
      height: "clamp(320px, 50vw, 520px)",
      overflow: "hidden",
      background: "#0d1b2a",
    }}>
      <img
        src={imageSrc}
        alt={imageAlt}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "top",
          display: "block",
          filter: "brightness(1.1) saturate(1.15)",
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.65) 100%)",
      }} />

      {/* Content bottom left */}
      <div style={{
        position: "absolute",
        bottom: "clamp(24px, 5vw, 48px)",
        left: "clamp(24px, 5vw, 64px)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxWidth: "90%",
      }}>
        {/* Tags */}
        <div style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
        }}>
          {tags.map((tag) => (
            <span
              key={tag.label}
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "clamp(10px, 1.5vw, 12px)",
                fontWeight: 700,
                padding: "5px 16px",
                borderRadius: "999px",
                fontFamily: "Arial, sans-serif",
                letterSpacing: "0.05em",
              }}
            >
              {tag.label}
            </span>
          ))}
        </div>

        {/* Green bar + Title */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}>
          <div style={{
            width: "4px",
            height: "clamp(40px, 6vw, 60px)",
            backgroundColor: "#6abf4b",
            borderRadius: "999px",
            flexShrink: 0,
          }} />
          <h1 style={{
            fontSize: "clamp(1.6rem, 5vw, 3.5rem)",
            fontWeight: 900,
            color: "#ffffff",
            margin: 0,
            lineHeight: 1.1,
            fontFamily: "Arial Black, Arial, sans-serif",
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
          }}>
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}