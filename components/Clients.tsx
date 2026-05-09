"use client";

const clients = [
  { name: "Sydney Trains", logo: "/logos/sydneytrains.webp" },
  { name: "ARTC", logo: "/logos/artc.webp" },
  { name: "John Holland", logo: "/logos/johnholland.webp" },
  { name: "UGL", logo: "/logos/ugl.webp" },
  { name: "JLL", logo: "/logos/jll.webp" },
  { name: "Ventia", logo: "/logos/ventia.webp" },
  { name: "Australia Post", logo: "/logos/australiapost.webp" },
  { name: "Westpac", logo: "/logos/westpac.webp" },
  { name: "NAB", logo: "/logos/nab.webp" },
  { name: "Kmart", logo: "/logos/kmart.webp" },
  { name: "Target", logo: "/logos/target.webp" },
  { name: "Coles", logo: "/logos/coles.webp" },
  { name: "Kathmandu", logo: "/logos/kathmandu.webp" },
  { name: "Oakley", logo: "/logos/oakley.webp" },
  { name: "Ray-Ban", logo: "/logos/rayban.webp" },
  { name: "Baby Bunting", logo: "/logos/babybunting.webp" },
  { name: "Lovisa", logo: "/logos/lovisa.webp" },
  { name: "Caltex", logo: "/logos/caltex.webp" },
  { name: "Reading Cinemas", logo: "/logos/readingcinemas.webp" },
  { name: "Legal Aid NSW", logo: "/logos/legalaid.webp" },
];

export default function Clients() {
  return (
    <>
      <style>{`
        .clients-section {
          background: white;
          padding: 60px 20px;
        }

        .clients-wrapper {
          max-width: 1280px;
          margin: 0 auto;
        }

        .clients-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .clients-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .clients-eyebrow-line {
          height: 2px;
          width: 40px;
          background: #16a34a;
        }

        .clients-eyebrow-text {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #16a34a;
          font-family: Arial, sans-serif;
        }

        .clients-title {
          font-size: clamp(1.6rem, 4vw, 3.2rem);
          font-weight: 900;
          color: #0f172a;
          font-family: Georgia, serif;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin: 0;
        }

        .clients-title span {
          color: #16a34a;
        }

        /* ── Logo Grid ── */
        .clients-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px 16px;
        }

        .client-card {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px 12px;
          border-radius: 12px;
          transition: transform 0.25s ease;
          cursor: default;
        }

        .client-card:hover {
          transform: scale(1.08);
        }

        .client-card img {
          width: 100%;
          max-width: 140px;
          max-height: 60px;
          object-fit: contain;
          display: block;
        }

        /* ── Tablet (480px+) ── */
        @media (min-width: 480px) {
          .clients-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 32px 20px;
          }

          .client-card img {
            max-width: 160px;
            max-height: 70px;
          }
        }

        /* ── Desktop (768px+) ── */
        @media (min-width: 768px) {
          .clients-section {
            padding: 80px 40px;
          }

          .clients-header {
            margin-bottom: 64px;
          }

          .clients-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 48px 24px;
          }

          .client-card img {
            max-width: 180px;
            max-height: 80px;
          }
        }

        /* ── Large Desktop (1024px+) ── */
        @media (min-width: 1024px) {
          .clients-section {
            padding: 100px 48px;
          }

          .clients-header {
            margin-bottom: 80px;
          }

          .clients-grid {
            grid-template-columns: repeat(5, 1fr);
            gap: 64px 24px;
          }

          .client-card img {
            max-width: 220px;
            max-height: 90px;
          }
        }
      `}</style>

      <section className="clients-section">
        <div className="clients-wrapper">

          {/* Header */}
          <div className="clients-header">
            <div className="clients-eyebrow">
              <div className="clients-eyebrow-line" />
              <span className="clients-eyebrow-text">Our Clients</span>
              <div className="clients-eyebrow-line" />
            </div>
            <h2 className="clients-title">
              You're In <span>Good Company</span>
            </h2>
          </div>

          {/* Logo Grid */}
          <div className="clients-grid">
            {clients.map((client) => (
              <div
                key={client.name}
                className="client-card"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  onError={e => {
                    const img = e.currentTarget as HTMLImageElement;
                    const parent = img.parentElement;
                    if (parent) {
                      img.style.display = "none";
                      parent.innerHTML = `<span style="font-size:1rem;font-weight:800;color:#1e293b;font-family:Arial,sans-serif;text-align:center;letter-spacing:-0.02em">${client.name}</span>`;
                    }
                  }}
                />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}