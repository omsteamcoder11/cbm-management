"use client";

import Link from "next/link";

export default function HelpGrow() {
  return (
    <>
      <style>{`
        .grow-section {
          background: #ffffff;
          padding: 60px 0 30px 0;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .grow-container {
          max-width: 1360px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          align-items: center;
          gap: 70px;
          padding: 0 50px;
        }

        /* --- Refined Typography --- */
        .grow-title {
          font-size: 54px;
          font-weight: 800; /* Balanced thickness */
          color: #0a0f1c; /* Sharpest contrast */
          margin-bottom: 20px;
          letter-spacing: -0.02em;
          line-height: 1.1;
          /* Subtle depth to prevent dullness */
          text-shadow: 0px 1px 1px rgba(0,0,0,0.05);
        }

        .grow-description {
          font-size: 18px;
          line-height: 1.6;
          color: #1a202c; /* Deep charcoal, not dull grey */
          margin-bottom: 18px;
          font-weight: 500; /* Just enough weight to read easily */
        }

        .grow-description-secondary {
          font-size: 16px;
          line-height: 1.7;
          color: #4a5568; 
          margin-bottom: 32px;
          font-weight: 400;
        }

        /* --- Logo-Matched Green Button --- */
        .grow-btn {
          display: inline-flex;
          align-items: center;
          padding: 12px 34px;
          background: #97d74b; /* Vibrant Logo Green */
          color: #ffffff;
          border-radius: 6px; /* Professional slight curve */
          font-weight: 700;
          font-size: 15px;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          text-decoration: none;
          transition: all 0.2s ease;
          border: none;
          box-shadow: 0 4px 14px rgba(151, 215, 75, 0.4);
        }

        .grow-btn:hover {
          background: #86c340;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(151, 215, 75, 0.5);
        }

        /* --- Image Styling --- */
        .grow-image-area {
          position: relative;
          height: 480px;
        }

        .image-skew-container {
          width: 100%;
          height: 100%;
          overflow: hidden;
          clip-path: polygon(15% 0, 100% 0, 100% 100%, 0% 100%);
          border-radius: 12px;
        }

        .image-skew-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 1024px) {
          .grow-container { grid-template-columns: 1fr; text-align: center; padding: 0 30px; }
          .grow-image-area { height: 350px; margin-top: 30px; }
          .grow-title { font-size: 42px; }
        }
      `}</style>

      <section className="grow-section">
        <div className="grow-container">
          
          <div className="grow-content">
            <h2 className="grow-title">Helping You Grow</h2>
            
            <p className="grow-description">
              Our management services are designed to help your business thrive, 
              improve operations and fuel growth.
            </p>
            
            <p className="grow-description-secondary">
              We collaborate with reliable trade service providers who are quick to 
              respond, simplifying communication to reduce your workload and give you 
              more time to achieve your business goals.
            </p>

            <Link href="/about" className="grow-btn">
              Learn More
            </Link>
          </div>

          <div className="grow-image-area">
            <div className="image-skew-container">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                alt="Modern Corporate Space"
              />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}