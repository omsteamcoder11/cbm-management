import Link from "next/link";

export default function PartnerWithUs() {
  return (
    <>
      <style>{`
        .partner-section {
          background-color: #f3f4f6;
          overflow: hidden;
        }

        .partner-wrapper {
          max-width: 1400px;
          margin: 0 auto;
        }

        .partner-grid {
          display: flex;
          flex-direction: column;
        }

        /* ── Image with diagonal clip ── */
        .partner-image {
          width: 100%;
          height: 280px;
          overflow: hidden;
          flex-shrink: 0;
          clip-path: polygon(0 0, 100% 0, 88% 100%, 0% 100%);
        }

        .partner-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* ── Content ── */
        .partner-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 36px 24px;
          background-color: #f3f4f6;
        }

        .partner-title {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 16px 0;
          line-height: 1.2;
        }

        .partner-text {
          color: #1f2937;
          font-size: 15px;
          line-height: 1.75;
          margin: 0 0 12px 0;
        }

        .partner-btn {
          display: inline-block;
          padding: 12px 30px;
          border: 2px solid #6abf4b;
          color: #6abf4b;
          font-weight: 600;
          border-radius: 999px;
          text-decoration: none;
          font-size: 14px;
          transition: all 0.25s;
          margin-top: 16px;
          width: fit-content;
        }

        .partner-btn:hover {
          background-color: #6abf4b;
          color: #fff;
        }

        /* ── Tablet ── */
        @media (min-width: 640px) {
          .partner-image {
            height: 340px;
          }

          .partner-content {
            padding: 48px 40px;
          }

          .partner-title {
            font-size: 32px;
          }
        }

        /* ── Desktop (900px+) ── */
        @media (min-width: 900px) {
          .partner-grid {
            flex-direction: row;
            align-items: stretch;
            min-height: 460px;
          }

          .partner-image {
            width: 52%;
            height: auto;
            min-height: 460px;
            /* Diagonal slant on right side — same as screenshot */
            clip-path: polygon(0 0, 100% 0, 88% 100%, 0% 100%);
          }

          .partner-content {
            width: 48%;
            padding: 60px 48px 60px 20px;
          }

          .partner-title {
            font-size: 36px;
            margin-bottom: 20px;
          }

          .partner-text {
            font-size: 16px;
          }
        }

        /* ── Large Desktop ── */
        @media (min-width: 1200px) {
          .partner-grid {
            min-height: 500px;
          }

          .partner-image {
            min-height: 500px;
          }

          .partner-title {
            font-size: 40px;
          }

          .partner-text {
            font-size: 17px;
          }

          .partner-content {
            padding: 70px 60px 70px 20px;
          }
        }
      `}</style>

      <section className="partner-section">
        <div className="partner-wrapper">
          <div className="partner-grid">

            {/* Left — Image with diagonal edge */}
            <div className="partner-image">
              <img
                src="/images/handshake.webp"
                alt="Partner With Us"
              />
            </div>

            {/* Right — Content */}
            <div className="partner-content">
              <h2 className="partner-title">Partner With Us</h2>

              <p className="partner-text">
                CBM Facility Enterprises is always on a mission to support and
                empower clients to fulfil their potential, increase scalability
                and achieve growth.
              </p>

              <p className="partner-text">
                We don't underestimate the importance of needing to trust your
                managed services provider, so we promise to build strong and
                supportive partnerships in the long term. Even when a project or
                job is finished, CBM Facility Enterprises will be there to help
                and support your business and assets.
              </p>

              <Link href="/contact" className="partner-btn">
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}