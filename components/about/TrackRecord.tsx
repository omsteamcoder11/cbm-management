export default function TrackRecord() {
  return (
    <section style={{ padding: "80px 80px" }} className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            <div style={{ width: "64px", height: "4px", backgroundColor: "#6abf4b", borderRadius: "999px", marginBottom: "24px" }} />

            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: "800", color: "#111827", lineHeight: "1.2", marginBottom: "28px" }}>
              A Legacy Built on <span style={{ color: "#6abf4b" }}>Trust & Excellence</span>
            </h2>

            <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.9", marginBottom: "24px", fontWeight: "500" }}>
              For 19 years, they have maintained a perfect track record with zero major
              incidents. The team understands the importance of supporting their clients
              and local tradespeople, and have built their business philosophy around
              long-term, rewarding partnerships.
            </p>
            <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.9", marginBottom: "24px", fontWeight: "500" }}>
              Today, CBM is the regional heart and national network for facility and
              maintenance services. It was and still is about how the team show up and
              the opportunities they all create together.
            </p>
            <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.9", fontWeight: "500" }}>
              Their story is a testament to the power of a clear vision, teamwork, and
              a commitment to our clients and the community. Their success serves as an
              inspiration to all who dream of making a difference!
            </p>
          </div>

          {/* Right — Image */}
          <div style={{ position: "relative" }}>
            {/* Green accent behind image */}
            <div style={{
              position: "absolute",
              top: "-12px",
              right: "-12px",
              width: "100%",
              height: "100%",
              backgroundColor: "#6abf4b20",
              borderRadius: "24px",
            }} />

            {/* Main Image */}
            <div style={{ position: "relative", borderRadius: "24px", overflow: "hidden", boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}>
              <img
                src="/images/cbm-office.webp"
                alt="CBM Office"
                style={{ width: "100%", height: "440px", objectFit: "cover", objectPosition: "center top", display: "block" }}
              />

              {/* Floating thumbnail — bottom right, same image */}
              <div style={{
                position: "absolute",
                bottom: "16px",
                right: "16px",
                width: "140px",
                height: "105px",
                borderRadius: "12px",
                overflow: "hidden",
                border: "3px solid white",
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
              }}>
                <img
                  src="/images/cbm-office.webp"
                  alt="CBM Team"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                />
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: "absolute",
              bottom: "-20px",
              left: "24px",
              backgroundColor: "#6abf4b",
              color: "white",
              padding: "12px 20px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(106,191,75,0.4)",
            }}>
              <div style={{ fontSize: "22px", fontWeight: "900", lineHeight: "1" }}>Zero</div>
              <div style={{ fontSize: "12px", color: "#dcfce7", marginTop: "4px" }}>Major Incidents</div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          section { padding: 60px 20px !important; }
        }
      `}</style>
    </section>
  );
}