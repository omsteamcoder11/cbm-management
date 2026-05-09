"use client";

import Link from "next/link";

const services = [
  {
    title: "Integrated Facilities Management",
    description1:
      "We'll take the stress out of managing and coordinating multiple trades for your sites and projects.",
    description2:
      "We strive to achieve synergy across the delivery of services through reliable responsiveness, consistent communication and systematic quality control so you'll have more time to achieve your business objectives.",
    image: "/images/integrated-facilities.webp",
    link: "/services/integrated-facilities-management",
    tag: "Facilities",
  },
  {
    title: "Strategic Asset Management",
    description1:
      "Increase your capacity to do business by putting your assets in qualified hands. No matter how broad your asset base, we can coordinate and implement the necessary trades to maintain your assets through preventative and proactive maintenance.",
    description2:
      "You'll benefit from reduced downtime, regular auditing, timely upgrades and lower operational costs in the long term.",
    image: "/images/strategic-asset.webp",
    link: "/services/strategic-asset-management",
    tag: "Asset Care",
  },
  {
    title: "Quality, Safety and Risk Assurance",
    description1:
      "We foster mutually beneficial partnerships built on integrity and respect. This helps us generate a quality management process that values good work and builds trust between our partners and invested stakeholders.",
    description2:
      "Naturally, the safety of both clients and team members is paramount, so we are continually identifying, assessing and minimising risk across facilities.",
    image: "/images/quality-safety.webp",
    link: "/services/quality-safety-risk-management",
    tag: "Safety",
  },
  {
    title: "Solutions",
    description1:
      "Get more time to focus on business strategies = enable growth and fulfill potential.",
    description2:
      "Our solutions-focused approach to all facets of management is systematically and strategically designed for better business outcomes. If you're experiencing any of the following issues, engage CBM for reliable, affordable and efficient solutions.",
    image: "/images/solutions.webp",
    link: "/services/solutions",
    tag: "Growth",
  },
];

export default function ServicesSection() {
  return (
    <>
      <style>{`
        :root {
          --g: #8cc63f;
          --g-dk: #6fa82e;
          --g-lt: #f0f8e4;
          --ink: #0a0a0a;
          --ink2: #2a2a2a;
          --ink3: #5a5a5a;
          --rule: #e2e2e2;
          --rule-lt: #f2f2f0;
          --bg: #ffffff;
          --hover-bg: #f8f8f6;
          --ease: cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* ─── Wrapper ─── */
        .sv-wrap {
          background: var(--bg);
          width: 100%;
        }

        /* ─── Header ─── */
        .sv-hd {
          max-width: 1200px;
          margin: 0 auto;
          padding: 88px 48px 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: end;
          gap: 48px;
          border-bottom: 2px solid var(--ink);
        }

        .sv-eyebrow {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--g);
          margin-bottom: 18px;
        }

        .sv-eyebrow span {
          display: block;
          width: 30px;
          height: 2px;
          background: var(--g);
        }

        .sv-hd-h {
          font-size: clamp(38px, 5vw, 62px);
          font-weight: 900;
          color: var(--ink);
          line-height: 1.0;
          letter-spacing: -0.035em;
          margin: 0;
        }

        .sv-hd-h em {
          font-style: normal;
          -webkit-text-stroke: 2px var(--g);
          color: transparent;
        }

        .sv-hd-right p {
          font-size: 16.5px;
          color: var(--ink2);
          line-height: 1.72;
          margin: 0 0 28px;
          max-width: 400px;
        }

        .sv-hd-count {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink3);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .sv-hd-count::before {
          content: "";
          display: block;
          width: 8px;
          height: 8px;
          background: var(--g);
        }

        /* ─── Service row ─── */
        .sv-row {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid var(--rule);
          transition: background 0.35s ease;
        }

        .sv-row:last-child {
          border-bottom: 2px solid var(--ink);
        }

        .sv-row:hover {
          background: var(--hover-bg);
        }

        /* ─── Image panel ─── */
        .sv-img {
          position: relative;
          overflow: hidden;
          background: var(--rule-lt);
        }

        .sv-row:nth-child(even) .sv-img {
          order: 2;
        }

        .sv-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.85s var(--ease);
          min-height: 420px;
        }

        .sv-row:hover .sv-img img {
          transform: scale(1.05);
        }

        /* Ghost number watermark */
        .sv-ghost-num {
          position: absolute;
          bottom: -10px;
          right: 12px;
          font-size: clamp(100px, 16vw, 180px);
          font-weight: 900;
          line-height: 1;
          color: rgba(255,255,255,0.14);
          letter-spacing: -0.06em;
          pointer-events: none;
          user-select: none;
        }

        /* Category tag */
        .sv-tag {
          position: absolute;
          top: 0;
          left: 0;
          background: var(--g);
          color: #fff;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          padding: 8px 16px;
        }

        /* Thin green strip on right of image */
        .sv-row:nth-child(odd) .sv-img::after {
          content: "";
          position: absolute;
          top: 0;
          right: 0;
          width: 4px;
          height: 100%;
          background: var(--g);
        }

        .sv-row:nth-child(even) .sv-img::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--g);
          z-index: 1;
        }

        /* ─── Content panel ─── */
        .sv-body {
          display: flex;
          flex-direction: column;
          padding: 52px 56px;
          border-left: 1px solid var(--rule);
        }

        .sv-row:nth-child(even) .sv-body {
          order: 1;
          border-left: none;
          border-right: 1px solid var(--rule);
        }

        .sv-idx {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--g);
          margin-bottom: 16px;
          display: block;
        }

        .sv-title {
          font-size: clamp(19px, 2vw, 26px);
          font-weight: 900;
          color: var(--ink);
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin: 0 0 24px;
        }

        /* Green bar that grows on hover */
        .sv-bar {
          width: 44px;
          height: 3px;
          background: var(--g);
          margin-bottom: 28px;
          transition: width 0.5s var(--ease);
        }

        .sv-row:hover .sv-bar {
          width: 88px;
        }

        .sv-p {
          font-size: 15.5px;
          color: var(--ink2);
          line-height: 1.76;
          margin: 0 0 14px;
        }

        .sv-p:last-of-type {
          margin-bottom: 0;
        }

        /* ─── CTA strip ─── */
        .sv-cta {
          margin-top: auto;
          padding-top: 36px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--rule);
          margin-top: 36px;
        }

        /* Primary button — sharp, no radius */
        .sv-btn-primary {
          display: inline-flex;
          align-items: center;
          background: var(--ink);
          color: #fff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          text-decoration: none;
          padding: 14px 26px;
          border-radius: 0;
          transition: background 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .sv-btn-primary::after {
          content: "→";
          display: inline-block;
          margin-left: 0;
          max-width: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-width 0.35s var(--ease), margin-left 0.35s var(--ease), opacity 0.2s ease;
        }

        .sv-btn-primary:hover {
          background: var(--g);
        }

        .sv-btn-primary:hover::after {
          max-width: 24px;
          margin-left: 10px;
          opacity: 1;
        }

        /* Ghost link */
        .sv-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          font-weight: 700;
          color: var(--ink3);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          transition: color 0.2s, gap 0.3s;
        }

        .sv-btn-ghost::after {
          content: "→";
          transition: transform 0.25s ease;
        }

        .sv-btn-ghost:hover {
          color: var(--ink);
          gap: 10px;
        }

        .sv-btn-ghost:hover::after {
          transform: translateX(3px);
        }

        /* ─── MOBILE ─── */
        @media (max-width: 880px) {
          .sv-hd {
            grid-template-columns: 1fr;
            padding: 56px 24px 44px;
            gap: 28px;
          }

          .sv-hd-h {
            font-size: clamp(34px, 8vw, 48px);
          }

          .sv-hd-right p {
            max-width: 100%;
          }

          .sv-row,
          .sv-row:nth-child(even) {
            grid-template-columns: 1fr;
          }

          .sv-row:nth-child(even) .sv-img,
          .sv-row:nth-child(even) .sv-body {
            order: unset;
          }

          .sv-img img {
            min-height: 260px;
            max-height: 320px;
          }

          .sv-body,
          .sv-row:nth-child(even) .sv-body {
            padding: 36px 24px;
            border-left: none;
            border-right: none;
            border-top: 1px solid var(--rule);
          }

          .sv-row:nth-child(odd) .sv-img::after,
          .sv-row:nth-child(even) .sv-img::before {
            display: none;
          }

          .sv-cta {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }

          .sv-ghost-num {
            font-size: 100px;
          }
        }

        @media (max-width: 480px) {
          .sv-hd { padding: 44px 20px 36px; }
          .sv-body { padding: 28px 20px; }
          .sv-btn-primary { padding: 13px 22px; }
        }
      `}</style>

      <div className="sv-wrap">

        {/* ── Header ── */}
        <div className="sv-hd">
          <div>
            <div className="sv-eyebrow">
              <span />
              Our Services
            </div>
            <h2 className="sv-hd-h">
              What We<br /><em>Do Best</em>
            </h2>
          </div>
          <div className="sv-hd-right">
            <p>
              Delivering reliable, integrated solutions designed to keep your operations running smoothly — so you can focus on what matters most.
            </p>
            <span className="sv-hd-count">{services.length} Core Services</span>
          </div>
        </div>

        {/* ── Service rows ── */}
        {services.map((svc, i) => (
          <div className="sv-row" key={svc.title}>

            {/* Image */}
            <div className="sv-img">
              <img src={svc.image} alt={svc.title} />
              <div className="sv-ghost-num">0{i + 1}</div>
              <span className="sv-tag">{svc.tag}</span>
            </div>

            {/* Content */}
            <div className="sv-body">
              <span className="sv-idx">Service — 0{i + 1}</span>
              <h3 className="sv-title">{svc.title}</h3>
              <div className="sv-bar" />
              <p className="sv-p">{svc.description1}</p>
              <p className="sv-p">{svc.description2}</p>
              <div className="sv-cta">
                <Link href={svc.link} className="sv-btn-primary">
                  Learn More
                </Link>
                <Link href={svc.link} className="sv-btn-ghost">
                  View Details
                </Link>
              </div>
            </div>

          </div>
        ))}

      </div>
    </>
  );
}