import Image from "next/image";

export default function QualityControlled() {
  return (
    <>
      <style>{`
        .qc-section {
          background-color: #ffffff;
          padding: 80px 0;
          overflow: hidden;
        }

        .qc-wrapper {
          display: flex;
          flex-direction: row;
          align-items: center;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          gap: 0;
        }

        .qc-image-container {
          position: relative;
          flex-shrink: 0;
          width: 48%;
          height: 440px;
          clip-path: polygon(0 0, 94% 0, 100% 100%, 0 100%);
          overflow: hidden;
        }

        .qc-text {
          flex: 1;
          padding: 0 60px 0 60px;
        }

        .qc-heading {
          font-size: 36px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 28px;
          line-height: 1.2;
          letter-spacing: -0.5px;
        }

        .qc-para {
          font-size: 17px;
          color: #1f2937;
          line-height: 1.85;
          margin-bottom: 20px;
        }

        .qc-para:last-child {
          margin-bottom: 0;
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .qc-section {
            padding: 60px 0;
          }
          .qc-image-container {
            width: 50%;
            height: 380px;
          }
          .qc-text {
            padding: 0 40px 0 40px;
          }
          .qc-heading {
            font-size: 28px;
          }
          .qc-para {
            font-size: 16px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .qc-section {
            padding: 40px 0;
          }
          .qc-wrapper {
            flex-direction: column;
          }
          .qc-image-container {
            width: 100%;
            height: 260px;
            clip-path: polygon(0 0, 100% 0, 100% 92%, 0 100%);
          }
          .qc-text {
            padding: 28px 24px 0 24px;
          }
          .qc-heading {
            font-size: 26px;
            margin-bottom: 16px;
          }
          .qc-para {
            font-size: 15px;
          }
        }
      `}</style>

      <section className="qc-section">
        <div className="qc-wrapper">

          {/* Image */}
          <div className="qc-image-container">
            <Image
              src="/images/qualitycontrolled.webp"
              alt="CBM quality controlled worker"
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 48vw"
              priority
            />
          </div>

          {/* Text */}
          <div className="qc-text">
            <h2 className="qc-heading">Quality Controlled</h2>
            <p className="qc-para">
              CBM is your missing link for unparalleled quality, safety and risk
              assurance. Because we build respectful relationships with our
              partners and clients, there is a sense of pride in our work and a
              circle of accountability where everyone benefits.
            </p>
            <p className="qc-para">
              It's through these collaborative and supportive partnerships that
              we are able to exact the highest possible levels of quality
              management.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}