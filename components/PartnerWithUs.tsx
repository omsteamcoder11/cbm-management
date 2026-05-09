import Link from "next/link";

export default function PartnerWithUs() {
  return (
    <>
      <style>{`
        .partner-section {
          background-color: #f9fafb;
        }
        .partner-wrapper {
          max-width: 1400px;
          margin: 0 auto;
        }
        .partner-grid {
          display: grid;
          grid-template-columns: 1fr;
        }
        .partner-image {
          height: 300px;
          overflow: hidden;
        }
        .partner-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .partner-content {
          padding: 40px 24px;
          background-color: #f9fafb;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .partner-title {
          font-size: 28px;
          font-weight: 900;
          color: #111827;
          margin-bottom: 24px;
        }
        .partner-text {
          color: #4b5563;
          font-size: 15px;
          line-height: 1.8;
          margin-bottom: 20px;
        }
        .partner-btn {
          display: inline-block;
          padding: 12px 32px;
          border: 2px solid #6abf4b;
          color: #6abf4b;
          font-weight: 600;
          border-radius: 999px;
          text-decoration: none;
          font-size: 15px;
          transition: all 0.3s;
        }
        .partner-btn:hover {
          background-color: #6abf4b;
          color: #fff;
        }

        /* ── Desktop (768px and above) ── */
        @media (min-width: 768px) {
          .partner-grid {
            grid-template-columns: 1fr 1fr;
          }
          .partner-image {
            height: 480px;
          }
          .partner-content {
            padding: 80px 60px;
          }
          .partner-title {
            font-size: 36px;
          }
          .partner-text {
            font-size: 16px;
          }
        }
      `}</style>

      <section className="partner-section">
        <div className="partner-wrapper">
          <div className="partner-grid">

            {/* Left — Image */}
            <div className="partner-image">
              <img
                src="/images/handshake.webp"
                alt="Partner With Us"
              />
            </div>

            {/* Right — Text */}
            <div className="partner-content">
              <h2 className="partner-title">Partner With Us</h2>
              <p className="partner-text">
                CBM Facility Enterprises is always on a mission to support and empower clients
                to fulfil their potential, increase scalability and achieve growth.
              </p>
              <p className="partner-text" style={{ marginBottom: "36px" }}>
                We don't underestimate the importance of needing to trust your managed services
                provider, so we promise to build strong and supportive partnerships in the long
                term. Even when a project or job is finished, CBM Facility Enterprises will be
                there to help and support your business and assets.
              </p>
              <div>
                <Link href="/contact" className="partner-btn">
                  Contact Us
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}