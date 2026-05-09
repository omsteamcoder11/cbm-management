"use client";
import Link from "next/link";

const services = [
  {
    title: "Integrated Facilities Management",
    description:
      "Allow us to take care of the complexities of managing and coordinating multiple trades for your sites and projects. Our objective is to guarantee a smooth delivery of services through responsiveness, clear communication, and unwavering commitment to excellence.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    href: "/services/integrated-facilities-management",
  },
  {
    title: "Preventative Maintenance",
    description:
      "Boost your business capabilities by entrusting your assets to our expertise. We manage all necessary maintenance work, ensuring preventative care that leads to less downtime, consistent audits, prompt upgrades, and ultimately, reduced operational costs.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070&auto=format&fit=crop",
    href: "/services/strategic-asset-management",
  },
  {
    title: "Quality, Safety and Risk Assurance",
    description:
      "We prioritise building trustful partnerships to establish a quality management process. Ensuring the safety of our clients and team is crucial; we constantly manage risks to maintain a secure environment.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop",
    href: "/services/quality-safety-risk-management",
  },
];

export default function OurServices() {
  return (
    <>
      <style>{`
        .os-section {
          background: #f0f0ee;
          padding: 88px 48px;
          width: 100%;
          box-sizing: border-box;
        }

        .os-inner {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* ── Header ── */
        .os-header {
          margin-bottom: 56px;
        }

        .os-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #8cc63f;
          margin-bottom: 12px;
        }

        .os-eyebrow-line {
          display: block;
          width: 28px;
          height: 2px;
          background: #8cc63f;
          flex-shrink: 0;
        }

        .os-title {
          font-size: clamp(30px, 4vw, 48px);
          font-weight: 900;
          color: #0a0a0a;
          line-height: 1.08;
          letter-spacing: -0.03em;
          margin: 0 0 16px;
        }

        .os-subtitle {
          font-size: 16px;
          color: #555;
          line-height: 1.7;
          margin: 0;
          max-width: 520px;
        }

        /* ── Grid ── */
        .os-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        /* ── Card ── */
        .os-card {
          display: flex;
          flex-direction: column;
          background: #ffffff;
          text-decoration: none;
          position: relative;
          border-top: 3px solid transparent;
          box-shadow:
            0 2px 4px rgba(0,0,0,0.06),
            0 8px 20px rgba(0,0,0,0.07);
          transition:
            transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease;
        }

        .os-card:hover {
          transform: translateY(-8px);
          border-top-color: #8cc63f;
          box-shadow:
            0 8px 16px rgba(0,0,0,0.08),
            0 24px 48px rgba(0,0,0,0.10);
        }

        /* Image */
        .os-card-img {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #ddd;
        }

        .os-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .os-card:hover .os-card-img img {
          transform: scale(1.06);
        }

        /* Content */
        .os-card-body {
          padding: 28px 28px 32px;
          display: flex;
          flex-direction: column;
          flex: 1;
          border-left: 1px solid #ececec;
          border-right: 1px solid #ececec;
          border-bottom: 1px solid #ececec;
        }

        .os-card-title {
          font-size: clamp(16px, 1.5vw, 20px);
          font-weight: 900;
          color: #0a0a0a;
          line-height: 1.25;
          letter-spacing: -0.02em;
          margin: 0 0 14px;
        }

        /* Green bar */
        .os-card-bar {
          width: 36px;
          height: 3px;
          background: #8cc63f;
          margin-bottom: 18px;
          transition: width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          flex-shrink: 0;
        }

        .os-card:hover .os-card-bar {
          width: 64px;
        }

        .os-card-desc {
          font-size: 15px;
          color: #4a4a4a;
          line-height: 1.78;
          margin: 0 0 28px;
          flex: 1;
        }

        /* CTA */
        .os-card-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #f0f0f0;
          padding-top: 20px;
          margin-top: auto;
        }

        .os-card-link {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.13em;
          text-transform: uppercase;
          color: #0a0a0a;
          transition: color 0.2s;
        }

        .os-card:hover .os-card-link {
          color: #8cc63f;
        }

        .os-card-arrow {
          width: 34px;
          height: 34px;
          background: #0a0a0a;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 15px;
          flex-shrink: 0;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .os-card:hover .os-card-arrow {
          background: #8cc63f;
          transform: translateX(3px);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .os-section { padding: 72px 32px; }
          .os-grid { gap: 24px; }
        }

        @media (max-width: 860px) {
          .os-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .os-section { padding: 52px 20px; }
          .os-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .os-card-body { padding: 22px 22px 26px; }
        }
      `}</style>

      <section className="os-section">
        <div className="os-inner">

          {/* Header */}
          <div className="os-header">
            <div className="os-eyebrow">
              <span className="os-eyebrow-line" />
              Our Expertise
            </div>
            <h2 className="os-title">Explore Services</h2>
            <p className="os-subtitle">
              Delivering reliable, integrated solutions designed to keep your
              operations running smoothly — so you can focus on what matters most.
            </p>
          </div>

          {/* Grid */}
          <div className="os-grid">
            {services.map((svc) => (
              <Link href={svc.href} className="os-card" key={svc.title}>

                {/* Image */}
                <div className="os-card-img">
                  <img src={svc.image} alt={svc.title} />
                </div>

                {/* Body */}
                <div className="os-card-body">
                  <h3 className="os-card-title">{svc.title}</h3>
                  <div className="os-card-bar" />
                  <p className="os-card-desc">{svc.description}</p>
                  <div className="os-card-cta">
                    <span className="os-card-link">Learn More</span>
                    <span className="os-card-arrow">→</span>
                  </div>
                </div>

              </Link>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}