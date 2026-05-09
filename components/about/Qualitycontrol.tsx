export default function Qualitycontrol() {
  return (
    <section style={{
      background: "#ffffff",
      width: "100%",
      display: "block",
      position: "static",
      padding: "clamp(50px, 8vw, 80px) clamp(20px, 5vw, 60px)",
      boxSizing: "border-box",
    }}>
      <style>{`
        .qc-wrapper {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 60px;
        }
        .qc-col {
          flex: 1;
          min-width: 0;
        }
        .qc-img-box {
          border-radius: 12px;
          overflow: hidden;
          height: 420px;
        }
        .qc-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(1.7) saturate(1.4) contrast(1.06);
        }
        .qc-bar {
          width: 64px;
          height: 4px;
          background: #6abf4b;
          border-radius: 999px;
          margin-bottom: 24px;
        }
        @media (max-width: 900px) {
          .qc-wrapper {
            flex-direction: column !important;
            gap: 36px;
          }
          .qc-col {
            width: 100%;
          }
          .qc-img-box {
            height: 280px !important;
          }
          .qc-text-col {
            text-align: center;
          }
          .qc-bar {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
      `}</style>

      <div className="qc-wrapper">
        {/* Image */}
        <div className="qc-col qc-img-box">
          <img
            src="/images/locksmith-bright.webp"
            alt="Tradesperson working on door lock"
          />
        </div>

        {/* Text */}
        <div className="qc-col qc-text-col">
          <div className="qc-bar" />
          <h2 style={{
            fontSize: "clamp(28px, 3vw, 44px)",
            fontWeight: "900",
            color: "#0a0a0a",
            margin: "0 0 28px",
            lineHeight: "1.15",
          }}>
            Quality <span style={{ color: "#6abf4b" }}>Control</span>
          </h2>
          <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.85", margin: "0 0 20px", fontWeight: "500" }}>
            Our thorough background checks and management systems aren&apos;t
            just to keep everyone covered, but form part of a quality assurance
            process that ensures jobs are properly attended and completed. Noone
            is left to work independently with complete support offered by the
            CBM team at every stage.
          </p>
          <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.85", margin: "0", fontWeight: "500" }}>
            We highly value our trade service partners and always look for ways
            to build trusting and respectful relationships. This is why every
            tradesperson we send values the work they do and the assets they
            attend.
          </p>
        </div>
      </div>
    </section>
  );
}