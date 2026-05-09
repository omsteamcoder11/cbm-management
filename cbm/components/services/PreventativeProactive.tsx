import Image from "next/image";

export default function PreventativeProactive() {
  return (
    <section style={{ 
      backgroundColor: "#f8f9fa", // Light grey background to distinguish from white sections
      padding: "clamp(60px, 8vw, 100px) 0",
      overflow: "hidden" 
    }}>
      <div style={{ 
        maxWidth: "1400px", 
        margin: "0 auto", 
        padding: "0 clamp(20px, 5vw, 80px)" 
      }}>
        <div style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap", // Handles mobile stacking automatically
          alignItems: "center",
          gap: "clamp(40px, 8vw, 100px)",
          justifyContent: "center"
        }}>

          {/* Text Container - Left */}
          <div style={{ 
            flex: "1 1 500px", // Takes half space, drops at 500px
            display: "flex",
            flexDirection: "column",
          }}>
            <h2 style={{
              fontSize: "clamp(34px, 4vw, 44px)",
              fontWeight: "800",
              color: "#000000", // Sharp black
              marginBottom: "24px",
              lineHeight: "1.1",
              letterSpacing: "-0.03em"
            }}>
              Preventative and Proactive
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <p style={{
                fontSize: "18px",
                color: "#1a1a1a", // High-contrast charcoal
                lineHeight: "1.7",
                margin: "0",
                fontWeight: "450", // Anti-dull weight
              }}>
                Our preventative maintenance processes and routine checks keep you
                one step ahead of potential problems, defects or malfunctions. This can
                save considerable stress and money as you'll have reduced incidents of
                costly, urgent repairs.
              </p>
              
              <p style={{
                fontSize: "18px",
                color: "#1a1a1a",
                lineHeight: "1.7",
                margin: "0",
                fontWeight: "450",
              }}>
                When it comes to proactive maintenance, we strive to keep your assets in
                peak performance and keep you updated with clear and constant
                communication.
              </p>
            </div>
          </div>

          {/* Image Container - Right */}
          <div style={{
            flex: "1 1 500px", 
            position: "relative",
            aspectRatio: "1.4 / 1", // Maintains consistent professional height
            minHeight: "350px",
            overflow: "hidden",
            borderRadius: "4px",
            // Diagonal cut on the LEFT side of the image
            clipPath: "polygon(6% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}>
            <Image
              src="/images/gardenerpruning.webp"
              alt="CBM preventative maintenance"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  );
}