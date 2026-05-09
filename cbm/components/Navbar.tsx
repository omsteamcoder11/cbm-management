"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      { label: "Our Story", href: "/about#story" },
      { label: "Vision, Mission & Values", href: "/about/vision" },
      { label: "Compliance & Certification", href: "/about/compliance-certification" },
      { label: "Become A CBM Contractor", href: "/about/become-a-cbm-contractor" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "Integrated Facilities Management", href: "/services/integrated-facilities-management" },
      { label: "Strategic Asset Management", href: "/services/strategic-asset-management" },
      { label: "Quality, Safety & Risk Management", href: "/services/quality-safety-risk-management" },
      { label: "Solutions", href: "/services/solutions" },
    ],
  },
  { label: "Our Clients", href: "/clients" },
  { label: "Case Studies", href: "/case-studies" },
];

export default function EliteNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpander, setMobileExpander] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  return (
    <>
      <style jsx global>{`
        * { box-sizing: border-box; }

        .nav-link-item {
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 10px 0;
          position: relative;
          white-space: nowrap;
          transition: color 0.2s;
        }
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 0;
          width: 0;
          height: 2px;
          background: #6abf4b;
          transition: width 0.25s ease;
          border-radius: 2px;
        }
        .nav-link-item:hover { color: #6abf4b !important; }
        .nav-link-item:hover::after { width: 100%; }

        .dropdown-link-elite {
          display: block;
          padding: 14px 22px;
          color: #1a1a1a;
          font-weight: 600;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.25s;
          border-bottom: 1px solid #f5f5f5;
          border-left: 3px solid transparent;
        }
        .dropdown-link-elite:hover {
          background: #f1f8e9;
          color: #6abf4b;
          padding-left: 28px;
          border-left-color: #6abf4b;
        }

        .contact-btn-premium {
          transition: all 0.25s ease !important;
        }
        .contact-btn-premium:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 8px 24px rgba(106,191,75,0.45) !important;
          background: #5aaf3b !important;
          border-color: #5aaf3b !important;
        }

        .mobile-nav-label {
          font-size: 17px;
          font-weight: 700;
          color: #111;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          user-select: none;
          width: 100%;
          border: none;
          background: transparent;
          text-align: left;
          cursor: pointer;
        }
        .mobile-nav-label:hover { color: #6abf4b; }

        .mobile-sub-link {
          font-size: 15px;
          color: #555;
          text-decoration: none;
          display: block;
          padding: 10px 0;
          transition: color 0.2s;
        }
        .mobile-sub-link:hover { color: #6abf4b; }

        .logo-dark-bg {
          filter: brightness(0) invert(1) drop-shadow(0 2px 8px rgba(0,0,0,0.4));
        }
        .logo-light-bg {
          filter: none;
        }

        @media (max-width: 1023px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: flex !important; }
          .nav-outer { padding: 0 20px !important; }
        }
        @media (min-width: 1024px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          transition: "all 0.4s cubic-bezier(0.4,0,0.2,1)",
          background: scrolled
            ? "#ffffff"
            : "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 70%, transparent 100%)",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.10)" : "none",
          padding: scrolled ? "8px 0" : "16px 0",
        }}
      >
        <div
          className="nav-outer"
          style={{
            maxWidth: 1440,
            margin: "0 auto",
            padding: "0 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* LOGO */}
          <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              background: !scrolled ? "rgba(255,255,255,0.15)" : "transparent",
              backdropFilter: !scrolled ? "blur(8px)" : "none",
              borderRadius: !scrolled ? "10px" : "0",
              padding: !scrolled ? "6px 12px" : "0",
              border: !scrolled ? "1px solid rgba(255,255,255,0.25)" : "none",
              transition: "all 0.3s ease",
            }}>
              <Image
                src="/logos/cbm2.webp"
                alt="CBM Managed Group"
                width={240}
                height={72}
                priority
                className={!scrolled ? "logo-dark-bg" : "logo-light-bg"}
                style={{
                  height: scrolled ? "56px" : "60px",
                  width: "auto",
                  objectFit: "contain",
                  transition: "all 0.3s ease",
                }}
              />
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <div className="desktop-menu" style={{ alignItems: "center", gap: 32 }}>
            {navLinks.map((link) => (
              <div
                key={link.label}
                style={{ position: "relative" }}
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="nav-link-item"
                  style={{
                    color: scrolled ? "#1a1a1a" : "#ffffff",
                    textShadow: !scrolled ? "0 1px 6px rgba(0,0,0,0.6)" : "none",
                  }}
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown
                      size={14}
                      style={{
                        transition: "transform 0.25s",
                        transform: activeDropdown === link.label ? "rotate(180deg)" : "none",
                      }}
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 8px)",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: 270,
                        background: "#fff",
                        border: "1px solid #efefef",
                        borderRadius: 4,
                        boxShadow: "0 16px 40px rgba(0,0,0,0.13)",
                        overflow: "hidden",
                        zIndex: 200,
                      }}
                    >
                      <div style={{ height: 3, background: "linear-gradient(to right, #6abf4b, #3a9a2a)" }} />
                      {link.dropdown.map((item) => (
                        <Link key={item.label} href={item.href} className="dropdown-link-elite">
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            {/* GREEN CONTACT BUTTON */}
            <Link
              href="/contact"
              className="contact-btn-premium"
              style={{
                background: scrolled ? "#6abf4b" : "rgba(106,191,75,0.2)",
                color: "#fff",
                padding: "12px 28px",
                fontSize: "15px",
                fontWeight: 800,
                textDecoration: "none",
                borderRadius: "50px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                border: scrolled ? "2px solid #6abf4b" : "2px solid rgba(106,191,75,0.8)",
                boxShadow: scrolled ? "0 4px 16px rgba(106,191,75,0.35)" : "0 4px 16px rgba(0,0,0,0.2)",
                whiteSpace: "nowrap",
                letterSpacing: "0.01em",
                backdropFilter: !scrolled ? "blur(8px)" : "none",
                transition: "all 0.3s ease",
              }}
            >
              Contact Us <ArrowRight size={15} />
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            className="mobile-toggle"
            onClick={() => setIsOpen(true)}
            style={{
              background: !scrolled ? "rgba(255,255,255,0.15)" : "transparent",
              backdropFilter: !scrolled ? "blur(8px)" : "none",
              border: !scrolled ? "1px solid rgba(255,255,255,0.3)" : "none",
              borderRadius: 8,
              cursor: "pointer",
              padding: "6px 8px",
              color: scrolled ? "#111" : "#fff",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
          >
            <Menu size={28} />
          </button>
        </div>
      </nav>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              style={{
                position: "fixed", inset: 0,
                background: "rgba(0,0,0,0.55)",
                zIndex: 199,
                backdropFilter: "blur(3px)",
              }}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              style={{
                position: "fixed",
                top: 0, right: 0, bottom: 0,
                width: "min(320px, 88vw)",
                background: "#fff",
                zIndex: 200,
                display: "flex",
                flexDirection: "column",
                overflowY: "auto",
                boxShadow: "-10px 0 30px rgba(0,0,0,0.1)",
              }}
            >
              {/* Mobile Header */}
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 24px",
                borderBottom: "3px solid #6abf4b",
              }}>
                <Image
                  src="/logos/cbm2.webp"
                  alt="CBM"
                  width={150}
                  height={42}
                  style={{ height: 42, width: "auto", objectFit: "contain" }}
                />
                <button
                  onClick={() => setIsOpen(false)}
                  style={{
                    background: "#f5f5f5",
                    border: "none",
                    cursor: "pointer",
                    padding: "6px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <X size={24} color="#111" />
                </button>
              </div>

              {/* Mobile Links */}
              <div style={{ flex: 1, padding: "10px 24px", display: "flex", flexDirection: "column" }}>
                {navLinks.map((link) => (
                  <div key={link.label} style={{ borderBottom: "1px solid #f5f5f5" }}>
                    {link.dropdown ? (
                      <button
                        className="mobile-nav-label"
                        onClick={() => setMobileExpander(mobileExpander === link.label ? null : link.label)}
                      >
                        {link.label}
                        <ChevronDown
                          size={18}
                          style={{
                            transition: "transform 0.3s",
                            transform: mobileExpander === link.label ? "rotate(180deg)" : "none",
                            color: "#6abf4b",
                          }}
                        />
                      </button>
                    ) : (
                      <Link href={link.href} className="mobile-nav-label" onClick={() => setIsOpen(false)}>
                        {link.label}
                      </Link>
                    )}

                    <AnimatePresence>
                      {link.dropdown && mobileExpander === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          style={{ overflow: "hidden" }}
                        >
                          <div style={{
                            paddingLeft: 16,
                            borderLeft: "2px solid #6abf4b",
                            marginBottom: 15,
                            marginTop: -5,
                          }}>
                            <Link
                              href={link.href}
                              className="mobile-sub-link"
                              style={{ fontWeight: 700, color: "#6abf4b" }}
                              onClick={() => setIsOpen(false)}
                            >
                              Overview
                            </Link>
                            {link.dropdown.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                className="mobile-sub-link"
                                onClick={() => setIsOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Mobile CTA */}
              <div style={{ padding: "20px 24px", background: "#fff" }}>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: "block",
                    background: "linear-gradient(135deg, #6abf4b, #5aaf3b)",
                    color: "#fff",
                    padding: "16px",
                    borderRadius: 50,
                    textAlign: "center",
                    fontWeight: 800,
                    textDecoration: "none",
                    fontSize: 14,
                    letterSpacing: "0.05em",
                    boxShadow: "0 4px 16px rgba(106,191,75,0.35)",
                  }}
                >
                  GET IN TOUCH →
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}