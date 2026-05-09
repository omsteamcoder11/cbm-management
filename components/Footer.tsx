import Link from "next/link";

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Vision, Mission & Values", href: "/about/vision" },
  { label: "Compliance & Certification", href: "/about/compliance-certification" },
  { label: "Become A CBM Contractor", href: "/about/become-a-cbm-contractor" },
];

const serviceLinks = [
  { label: "Integrated Facilities Management", href: "/services/integrated-facilities-management", active: false },
  { label: "Strategic Asset Management", href: "/services/strategic-asset-management", active: false },
  { label: "Quality, Safety & Risk Management", href: "/services/quality-safety-risk-management", active: false },
  { label: "Solutions", href: "/services/solutions", active: false },
];

const socialLinks = [
  { label: "f", title: "Facebook" },
  { label: "in", title: "LinkedIn" },
  { label: "li", title: "Instagram" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        .footer-main {
          background-color: #0d0d0d;
          color: #fff;
          padding: 48px 20px 32px;
          border-top: 4px solid #6abf4b;
        }

        .footer-grid {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 36px;
        }

        .footer-col h3 {
          font-size: 15px;
          font-weight: 700;
          margin: 0 0 16px 0;
          color: #fff;
        }

        .footer-col ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-col ul li {
          margin-bottom: 10px;
        }

        .footer-col ul li a {
          color: #9ca3af;
          font-size: 14px;
          text-decoration: none;
          transition: color 0.2s;
        }

        .footer-col ul li a:hover {
          color: #6abf4b;
        }

        .footer-col ul li a.active {
          color: #6abf4b;
        }

        /* Connect list */
        .connect-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .connect-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
        }

        .connect-icon {
          color: #6abf4b;
          font-size: 16px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .connect-item a,
        .connect-item address {
          color: #9ca3af;
          font-size: 14px;
          text-decoration: none;
          font-style: normal;
          line-height: 1.7;
          word-break: break-all;
        }

        .connect-item a:hover {
          color: #6abf4b;
        }

        /* Social */
        .social-row {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .social-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid #6abf4b;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6abf4b;
          font-weight: 700;
          font-size: 13px;
          text-decoration: none;
          transition: all 0.2s;
        }

        .social-btn:hover {
          background-color: #6abf4b;
          color: #fff;
        }

        /* Acknowledgement */
        .footer-ack {
          max-width: 1400px;
          margin: 40px auto 0;
          background-color: #1a1a1a;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .footer-flag {
          position: relative;
          width: 56px;
          height: 36px;
          flex-shrink: 0;
          border-radius: 4px;
          overflow: hidden;
        }

        .footer-flag-top {
          height: 50%;
          background-color: #000;
        }

        .footer-flag-bottom {
          height: 50%;
          background-color: #cc0000;
        }

        .footer-flag-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: #FFD700;
        }

        .footer-ack p {
          color: #9ca3af;
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
        }

        .footer-ack strong {
          color: #fff;
        }

        /* Bottom bar */
        .footer-bottom {
          background-color: #080808;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          text-align: center;
        }

        .footer-bottom p {
          color: #6b7280;
          font-size: 12px;
          margin: 0;
        }

        .footer-bottom a {
          color: #6b7280;
          text-decoration: underline;
        }

        .footer-bottom span {
          color: #d1d5db;
        }

        /* ── Tablet (600px+) ── */
        @media (min-width: 600px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        /* ── Desktop (900px+) ── */
        @media (min-width: 900px) {
          .footer-main {
            padding: 64px 48px 40px;
          }

          .footer-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 48px;
          }

          .footer-ack {
            padding: 20px 28px;
            align-items: center;
          }

          .footer-bottom {
            padding: 16px 80px;
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }

        /* ── Large Desktop (1200px+) ── */
        @media (min-width: 1200px) {
          .footer-main {
            padding: 64px 80px 40px;
          }
        }
      `}</style>

      <footer>
        {/* Main Footer */}
        <div className="footer-main">
          <div className="footer-grid">

            {/* About Us */}
            <div className="footer-col">
              <h3>About Us</h3>
              <ul>
                {aboutLinks.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-col">
              <h3>Services</h3>
              <ul>
                {serviceLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={item.active ? "active" : ""}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="footer-col">
              <h3>Connect</h3>
              <ul className="connect-list">
                <li className="connect-item">
                  <span className="connect-icon">📞</span>
                  <a href="tel:9962057008">9962057008</a>
                </li>
                <li className="connect-item">
                  <span className="connect-icon">✉️</span>
                  <a href="mailto:hemalatha@cbmfacilityindia.com">
                    hemalatha@cbmfacilityindia.com
                  </a>
                </li>
                <li className="connect-item">
                  <span className="connect-icon">📍</span>
                  <address>
                    No 22/110 Gomadha Nagar,<br />
                    Tiruvottriyur,<br />
                    Chennai - 600019
                  </address>
                </li>
              </ul>
            </div>

            {/* Follow Us */}
            <div className="footer-col">
              <h3>Follow Us</h3>
              <div className="social-row">
                {socialLinks.map((s) => (
                  
                <a    key={s.title}
                    href="#"
                    title={s.title}
                    className="social-btn"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Acknowledgement Banner */}
          <div className="footer-ack">
            <div className="footer-flag">
              <div className="footer-flag-top" />
              <div className="footer-flag-bottom" />
              <div className="footer-flag-circle" />
            </div>
            <p>
              <strong>CBM Facility Enterprises</strong> acknowledges Traditional
              Owners of Country throughout Australia and recognises the continuing
              connection to lands, waters and communities. We pay our respect to
              Aboriginal and Torres Strait Islander cultures; and to Elders past
              and present.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>
            Copyright {new Date().getFullYear()} CBM Facility Enterprises.{" "}
            <Link href="#">Privacy Policy</Link>. All rights reserved.
          </p>
          <p>
            Website by <span>Content Chemistry</span>
          </p>
        </div>
      </footer>
    </>
  );
}