export default function AlwaysAccountable() {
  return (
    <section style={{
      background: "#f9fafb",
      width: "100%",
      display: "block",
      position: "static",
      padding: "clamp(50px, 8vw, 80px) clamp(20px, 5vw, 60px)",
      boxSizing: "border-box",
    }}>
      <style>{`
        .aa-wrapper {
          max-width: 1300px;
          margin: 0 auto;
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 60px;
        }
        .aa-col {
          flex: 1;
          min-width: 0;
        }
        .aa-img-box {
          border-radius: 12px;
          overflow: hidden;
          height: 420px;
        }
        .aa-img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          filter: brightness(1.05) saturate(1.1) contrast(1.05);
        }
        .aa-bar {
          width: 64px;
          height: 4px;
          background: #6abf4b;
          border-radius: 999px;
          margin-bottom: 24px;
        }
        @media (max-width: 900px) {
          .aa-wrapper {
            flex-direction: column !important;
            gap: 36px;
          }
          .aa-col {
            width: 100%;
          }
          .aa-img-box {
            height: 280px !important;
            order: 2;
          }
          .aa-text-col {
            order: 1;
            text-align: center;
          }
          .aa-bar {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
      `}</style>

      <div className="aa-wrapper">
        {/* Text */}
        <div className="aa-col aa-text-col">
          <div className="aa-bar" />
          <h2 style={{
            fontSize: "clamp(28px, 3vw, 44px)",
            fontWeight: "900",
            color: "#0a0a0a",
            margin: "0 0 28px",
            lineHeight: "1.15",
          }}>
            Always <span style={{ color: "#6abf4b" }}>Accountable</span>
          </h2>
          <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.85", margin: "0 0 20px", fontWeight: "500" }}>
            We can coordinate any necessary safety induction processes before
            our trade services even attend your site. CBM takes the time to
            educate, inform, facilitate and complete any safety assessments or
            training unique to your requirements.
          </p>
          <p style={{ color: "#111827", fontSize: "17px", lineHeight: "1.85", margin: "0", fontWeight: "500" }}>
            We can add TAKE 5 Assessments, High Risk Safe Work Method
            Statements, photos and other necessary checks to our mobile APP
            in real-time so there is no hold-up with paperwork. We also keep
            an electronic record of all quality and safety qualifications
            across team members and job sites so you&apos;re free to focus
            on business.
          </p>
        </div>

        {/* Image */}
        <div className="aa-col aa-img-box">
          <img
            src="/images/accountable.webp"
            alt="Always Accountable"
          />
        </div>
      </div>
    </section>
  );
}