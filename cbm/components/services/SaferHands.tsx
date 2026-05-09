"use client";

import Image from "next/image";

export default function SaferHands() {
  return (
    <>
      <style>{`
        .sh-section {
          background-color: #ffffff;
          padding: 80px 0;
          overflow: hidden;
        }

        .sh-wrapper {
          display: flex;
          flex-direction: row;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          gap: 0;
        }

        .sh-text {
          flex: 1;
          padding: 0 60px 0 60px;
          order: 1;
        }

        .sh-heading {
          font-size: 36px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 28px 0;
          line-height: 1.2;
          letter-spacing: -0.5px;
          font-family: Arial Black, Arial, sans-serif;
        }

        .sh-para {
          font-size: 17px;
          color: #1f2937;
          line-height: 1.85;
          margin-bottom: 20px;
          font-family: Arial, sans-serif;
          font-weight: 400;
        }

        .sh-para:last-child {
          margin-bottom: 0;
        }

        .sh-image-container {
          position: relative;
          flex-shrink: 0;
          width: 48%;
          height: 440px;
          clip-path: polygon(6% 0, 100% 0, 100% 100%, 0 100%);
          overflow: hidden;
          order: 2;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .sh-section {
            padding: 60px 0;
          }
          .sh-image-container {
            width: 50%;
            height: 380px;
          }
          .sh-text {
            padding: 0 40px 0 40px;
          }
          .sh-heading {
            font-size: 28px;
          }
          .sh-para {
            font-size: 16px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .sh-section {
            padding: 40px 0;
          }
          .sh-wrapper {
            flex-direction: column;
          }
          .sh-image-container {
            width: 100%;
            height: 260px;
            clip-path: polygon(0 0, 100% 0, 100% 92%, 0 100%);
            order: 1;
            border-radius: 0;
          }
          .sh-text {
            padding: 28px 24px 0 24px;
            order: 2;
          }
          .sh-heading {
            font-size: 26px;
            margin-bottom: 16px;
          }
          .sh-para {
            font-size: 15px;
          }
        }
      `}</style>

      <section className="sh-section">
        <div className="sh-wrapper">

          {/* LEFT: Text */}
          <div className="sh-text">
            <h2 className="sh-heading">Safer Hands</h2>
            <p className="sh-para">
              CBM adopts a Work Health Safety Management System which ensures a
              proactive risk management approach. If there are specific safety
              induction requirements, our service and contractor management team
              will supply the contractor with all the induction and site
              information they need to minimise risk and meet WHS compliance.
            </p>
            <p className="sh-para">
              We consider it our duty to make sure that only fully insured trade
              service partners with relevant qualifications attend your premises.
              We strictly maintain an up-to-date database of who is licensed,
              qualified, trained and insured to do the work.
            </p>
            <p className="sh-para">
              Our proactive safety culture means we are always looking for ways
              to improve safety outcomes for our clients, contractors and the
              community.
            </p>
          </div>

          {/* RIGHT: Image with diagonal LEFT edge */}
          <div className="sh-image-container">
            <Image
              src="/images/safer-hands.webp"
              alt="CBM Safer Hands"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 48vw"
              priority
            />
          </div>

        </div>
      </section>
    </>
  );
}