export default function StrategicAssetHeroBanner() {
  return (
    <section
      style={{
        position: "relative",
        height: "520px",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url('/images/strategic-asset.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 100%)",
        }}
      />

      {/* Title bottom left with green bar */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "64px",
          display: "flex",
          alignItems: "center",
          gap: "16px",
        }}
      >
        <div
          style={{
            width: "4px",
            height: "56px",
            backgroundColor: "#6abf4b",
            borderRadius: "999px",
          }}
        />
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 64px)",
            fontWeight: "900",
            color: "#ffffff",
            letterSpacing: "-0.5px",
            margin: 0,
          }}
        >
          Strategic Asset Management
        </h1>
      </div>
    </section>
  );
}