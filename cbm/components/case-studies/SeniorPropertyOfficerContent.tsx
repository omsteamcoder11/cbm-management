"use client";

import Link from "next/link";

const sections = [
  {
    title: "Challenges",
    paragraphs: [
      "As a large FM company we do not have the relationship management and communication process in place to partner with and engage the services of the local contractors at the grass roots level.",
      "They cannot navigate our extensive contracts and induction processes.",
    ],
  },
  {
    title: "Solutions",
    paragraphs: [
      "CBMs long standing and mutually respectful partnerships, education and communication with the trades people on the ground.",
    ],
  },
  {
    title: "Results",
    paragraphs: [
      "The way the CBM team communicates with services at ground level provides a streamlined service, I believe cannot be found anywhere else.",
    ],
  },
];

export default function SeniorPropertyOfficerContent() {
  return (
    <section className="content-section">
      <div className="content-inner">

        <h2 className="content-heading">About</h2>

        <p className="content-about">Rail Industry</p>

        {sections.map((section, idx) => (
          <div key={idx}>
            <div className="section-divider" />

            <div className="section-title-row">
              <span className="section-arrow">→</span>
              <h3 className="section-title">{section.title}</h3>
            </div>

            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="section-para">{para}</p>
            ))}
          </div>
        ))}

        <div className="back-btn-wrapper">
          <Link
            href="/case-studies"
            className="back-btn"
          >
            ← Back to Case Studies
          </Link>
        </div>

      </div>

      <style jsx>{`
        .content-section {
          background-color: #ffffff;
          padding: 48px 80px;
        }

        .content-inner {
          max-width: 62%;
          margin: 0;
        }

        .content-heading {
          font-size: 1.95rem;
          font-weight: 700;
          color: #0d0d0d;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          margin: 0 0 12px 0;
          letter-spacing: -0.01em;
        }

        .content-about {
          font-size: 1.18rem;
          color: #1c1c1c;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          line-height: 1.75;
          margin: 0 0 28px 0;
          font-weight: 400;
        }

        .section-divider {
          width: 100%;
          height: 2px;
          background-color: #6abf4b;
          margin-bottom: 28px;
          border-radius: 1px;
        }

        .section-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .section-arrow {
          color: #6abf4b;
          font-size: 1.1rem;
          font-weight: 700;
          font-family: Arial, sans-serif;
          flex-shrink: 0;
        }

        .section-title {
          font-size: 1.7rem;
          font-weight: 700;
          color: #0d0d0d;
          margin: 0;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          letter-spacing: -0.01em;
        }

        .section-para {
          font-size: 1.18rem;
          color: #1c1c1c;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          line-height: 1.75;
          margin: 0 0 20px 0;
          font-weight: 400;
        }

        .back-btn-wrapper {
          margin-top: 44px;
          margin-bottom: 12px;
        }

        .back-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #2563eb;
          color: #ffffff;
          font-size: 0.9rem;
          font-weight: 700;
          padding: 12px 28px;
          border-radius: 999px;
          text-decoration: none;
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          letter-spacing: 0.03em;
          transition: background-color 0.2s ease;
        }

        .back-btn:hover {
          background-color: #1d4ed8;
        }

        @media (max-width: 768px) {
          .content-section {
            padding: 32px 24px;
          }

          .content-inner {
            max-width: 100%;
          }

          .content-heading {
            font-size: 1.5rem;
          }

          .content-about {
            font-size: 1.05rem;
          }

          .section-title {
            font-size: 1.3rem;
          }

          .section-para {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </section>
  );
}