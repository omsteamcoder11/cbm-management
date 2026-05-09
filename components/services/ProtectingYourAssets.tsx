import Image from "next/image";

export default function ProtectingYourAssets() {
  return (
    <section style={{ 
      backgroundColor: "#ffffff", 
      // Reduced padding to remove the "too much space" issue from your screenshot
      padding: "clamp(40px, 6vw, 60px) 0", 
      width: "100%"
    }}>
      <div style={{ 
        maxWidth: "1400px", 
        margin: "0 auto", 
        padding: "0 clamp(20px, 5vw, 80px)" 
      }}>
        <div style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          alignItems: "center", // Ensures vertical alignment is centered
          gap: "clamp(40px, 8vw, 100px)",
          justifyContent: "center"
        }}>

          {/* Left Side: Image Container */}
          <div style={{
            flex: "1 1 500px", 
            position: "relative",
            aspectRatio: "1.5 / 1", // Standard professional wide ratio
            overflow: "hidden",
            // The precise diagonal clip from your UI reference
            clipPath: "polygon(0 0, 94% 0, 100% 100%, 0 100%)",
          }}>
            <Image
              src="/images/protecting-assets.webp"
              alt="CBM technician performing asset maintenance"
              fill
              style={{ objectFit: "cover", objectPosition: "center" }}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Right Side: Text Content */}
          <div style={{ 
            flex: "1 1 450px",
            display: "flex",
            flexDirection: "column",
            padding: "20px 0" // Minimal internal padding for breathing room
          }}>
            <h2 style={{
              fontSize: "clamp(34px, 4vw, 42px)",
              fontWeight: "800",
              color: "#000000",
              marginBottom: "24px",
              lineHeight: "1.1",
              letterSpacing: "-0.03em"
            }}>
              Protecting Your Assets
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{
                fontSize: "18px",
                color: "#1a1a1a", // Deep charcoal for high contrast (anti-dull)
                lineHeight: "1.7",
                margin: "0",
                fontWeight: "450", // Added weight for sharpness on mobile
              }}>
                CBM can professionally manage and service your assets across one or
                multiple sites, coordinating and scheduling routine maintenance for
                consistent and reliable performance.
              </p>
              
              <p style={{
                fontSize: "18px",
                color: "#1a1a1a",
                lineHeight: "1.7",
                margin: "0",
                fontWeight: "450",
              }}>
                Our flexible and customised asset management solutions will keep your
                assets running smoothly to deliver less downtime, uninterrupted business
                continuity and an overall reduction in operational costs.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}