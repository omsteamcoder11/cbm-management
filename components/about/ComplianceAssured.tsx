"use client";

export default function ComplianceAssured() {
  return (
    <section style={{
      background: "#ffffff",
      width: "100%",
      display: "block",
      position: "static",
      padding: "clamp(50px, 8vw, 100px) clamp(20px, 5vw, 60px)",
      boxSizing: "border-box",
    }}>
      <style>{`
        .ca-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 60px;
        }
        .ca-column {
          flex: 1;
          min-width: 0;
        }
        .ca-image-box {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          height: 480px;
        }
        .ca-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .ca-badge {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: #6abf4b;
          color: white;
          padding: 12px 20px;
          border-radius: 12px;
          text-align: left;
        }
        .ca-accent-bar {
          width: 60px;
          height: 4px;
          background: #6abf4b;
          border-radius: 10px;
          margin-bottom: 24px;
        }
        @media (max-width: 900px) {
          .ca-wrapper {
            flex-direction: column !important;
            gap: 36px;
          }
          .ca-column {
            width: 100%;
          }
          .ca-image-box {
            height: 280px !important;
          }
          .ca-accent-bar {
            margin-left: auto;
            margin-right: auto;
          }
          .ca-text-col {
            text-align: center;
          }
        }
      `}</style>

      <div className="ca-wrapper">
        {/* Image Column */}
        <div className="ca-column">
          <div className="ca-image-box">
            <img
              src="/images/compilanceassured.webp"
              alt="Compliance Assured"
            />
            <div className="ca-badge">
              <div style={{ fontSize: "24px", fontWeight: "900" }}>100%</div>
              <div style={{ fontSize: "11px", fontWeight: "600" }}>Compliance Rate</div>
            </div>
          </div>
        </div>

        {/* Text Column */}
        <div className="ca-column ca-text-col">
          <div className="ca-accent-bar" />
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: "800",
            color: "#0f172a",
            marginBottom: "24px",
            marginTop: "0",
            lineHeight: "1.1",
          }}>
            Compliance <span style={{ color: "#6abf4b" }}>Assured</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ color: "#334155", fontSize: "17px", lineHeight: "1.7", margin: 0 }}>
              Meeting all compliance requirements and guidelines is critical for safety and success on every job.
            </p>
            <p style={{ color: "#334155", fontSize: "17px", lineHeight: "1.7", margin: 0 }}>
              CBM offers full accountability and performs due diligence through strict safe work practices, assessments and WHS checks.
            </p>
            <p style={{ color: "#334155", fontSize: "17px", lineHeight: "1.7", margin: 0 }}>
              All trade service partners we assign are fully background-checked to ensure they have valid insurances, licenses, and security clearances.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}