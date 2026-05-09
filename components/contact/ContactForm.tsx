"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    interestedIn: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!formData.email) return;

    // ── WhatsApp Message ──
    const text = `*New Enquiry - CBM Facilities Group*

*Name:* ${formData.firstName} ${formData.lastName}
*Email:* ${formData.email}
*Phone:* ${formData.phone || "Not provided"}
*Location:* ${formData.location || "Not provided"}
*Interested In:* ${formData.interestedIn || "Not specified"}
*Message:* ${formData.message || "No message"}`;

    const whatsappURL = `https://wa.me/9962057008?text=${encodeURIComponent(text)}`;
    window.open(whatsappURL, "_blank");

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputStyle = (name: string) => ({
    width: "100%",
    padding: "13px 16px",
    border: `2px solid ${focused === name ? "#6abf4b" : "#e5e7eb"}`,
    borderRadius: "8px",
    fontSize: "15px",
    backgroundColor: "#ffffff",
    outline: "none",
    boxSizing: "border-box" as const,
    transition: "border-color 0.2s ease",
    color: "#111827",
  });

  const labelStyle = {
    fontSize: "13px",
    fontWeight: "600" as const,
    color: "#374151",
    display: "block",
    marginBottom: "6px",
    letterSpacing: "0.02em",
  };

  const contactItems = [
    {
      id: "ph1",
      gradient: ["#6abf4b", "#0ea5e9"],
      icon: (id: string) => (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "48px", height: "48px", flexShrink: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6abf4b" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <path d="M20 12 C20 12 14 18 14 26 C14 42 38 58 46 50 L50 46 C51 45 51 43 50 42 L44 36 C43 35 41 35 40 36 L37 39 C35 40 33 40 31 38 C27 34 22 28 24 26 L27 23 C28 22 28 20 27 19 L21 13 C20 12 20 12 20 12 Z" stroke={`url(#${id})`} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      ),
      label: "Call Us",
      value: "9962057008",
      href: "tel:9962057008",
    },
    {
      id: "em1",
      icon: (id: string) => (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "48px", height: "48px", flexShrink: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6abf4b" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <rect x="8" y="16" width="48" height="34" rx="4" stroke={`url(#${id})`} strokeWidth="3" />
          <path d="M8 20 L32 36 L56 20" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round" />
        </svg>
      ),
      label: "Email Us",
      value: "hemalatha@cbmfacilityindia.com",
      href: "mailto:hemalatha@cbmfacilityindia.com",
    },
    {
      id: "au1",
      icon: (id: string) => (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "48px", height: "48px", flexShrink: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6abf4b" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <path d="M32 8 C20 8 10 18 10 30 C10 46 32 58 32 58 C32 58 54 46 54 30 C54 18 44 8 32 8 Z" stroke={`url(#${id})`} strokeWidth="3" />
          <circle cx="32" cy="30" r="8" stroke={`url(#${id})`} strokeWidth="3" />
        </svg>
      ),
      label: "Service Areas",
      value: "Australia Wide / New Zealand / Hawaii",
      href: null,
    },
    {
      id: "cl1",
      icon: (id: string) => (
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "48px", height: "48px", flexShrink: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6abf4b" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="22" stroke={`url(#${id})`} strokeWidth="3" />
          <path d="M32 18 L32 32 L42 38" stroke={`url(#${id})`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      label: "Opening Hours",
      value: "Monday – Friday, 9am – 5pm",
      href: null,
    },
  ];

  return (
    <>
      <style>{`
        /* ... all your existing styles unchanged ... */
        .cf-section { background: #ffffff; padding: 48px 20px; }
        .cf-wrapper { max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px; }
        .cf-info { width: 100%; }
        .cf-eyebrow { display: inline-flex; align-items: center; gap: 8px; background: #f0fce8; border: 1px solid #b6e9a0; color: #2d7a12; font-size: 11px; font-weight: 700; padding: 5px 14px; border-radius: 999px; margin-bottom: 16px; letter-spacing: 0.05em; text-transform: uppercase; }
        .cf-title { font-size: 32px; font-weight: 900; color: #0f172a; margin: 0 0 16px; line-height: 1.15; font-family: Arial Black, Arial, sans-serif; }
        .cf-subtitle { color: #4b5563; font-size: 15px; line-height: 1.8; margin: 0 0 36px; max-width: 420px; }
        .cf-contacts { display: grid; grid-template-columns: 1fr; gap: 24px; }
        .cf-contact-item { display: flex; align-items: flex-start; gap: 16px; padding: 16px; border-radius: 12px; background: #f9fafb; border: 1px solid #f3f4f6; transition: box-shadow 0.2s, border-color 0.2s; }
        .cf-contact-item:hover { box-shadow: 0 4px 16px rgba(106,191,75,0.12); border-color: #b6e9a0; }
        .cf-contact-label { font-weight: 700; font-size: 14px; color: #111827; margin: 0 0 4px; }
        .cf-contact-value { color: #4b5563; font-size: 14px; margin: 0; text-decoration: none; word-break: break-all; transition: color 0.2s; }
        a.cf-contact-value:hover { color: #6abf4b; }
        .cf-form-wrap { width: 100%; background: #f8fafc; border-radius: 16px; padding: 28px 20px; border: 1px solid #e5e7eb; }
        .cf-form-title { font-size: 20px; font-weight: 800; color: #0f172a; margin: 0 0 24px; }
        .cf-row { display: grid; grid-template-columns: 1fr; gap: 16px; margin-bottom: 16px; }
        .cf-field { display: flex; flex-direction: column; }
        .cf-input, .cf-select, .cf-textarea { width: 100%; padding: 13px 16px; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 15px; background: #ffffff; outline: none; box-sizing: border-box; transition: border-color 0.2s ease, box-shadow 0.2s ease; color: #111827; font-family: inherit; }
        .cf-input:focus, .cf-select:focus, .cf-textarea:focus { border-color: #6abf4b; box-shadow: 0 0 0 3px rgba(106,191,75,0.12); }
        .cf-textarea { resize: none; min-height: 130px; }
        .cf-submit { width: 100%; padding: 15px 48px; background: linear-gradient(135deg, #6abf4b, #3a8f1f); color: #ffffff; font-size: 15px; font-weight: 700; border: none; border-radius: 999px; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 16px rgba(106,191,75,0.3); letter-spacing: 0.03em; margin-top: 8px; }
        .cf-submit:hover { background: linear-gradient(135deg, #3a8f1f, #6abf4b); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(106,191,75,0.4); }
        .cf-submit:active { transform: translateY(0); }
        .cf-success { display: flex; align-items: center; gap: 10px; background: #f0fce8; border: 1px solid #6abf4b; border-radius: 8px; padding: 14px 20px; color: #2d7a12; font-weight: 600; font-size: 14px; margin-bottom: 20px; animation: slideDown 0.3s ease; }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
        @media (min-width: 600px) { .cf-row { grid-template-columns: 1fr 1fr; } .cf-contacts { grid-template-columns: 1fr 1fr; } .cf-form-wrap { padding: 36px 32px; } }
        @media (min-width: 900px) { .cf-section { padding: 80px 48px; } .cf-wrapper { flex-direction: row; gap: 64px; align-items: flex-start; } .cf-info { width: 42%; flex-shrink: 0; } .cf-form-wrap { flex: 1; padding: 40px 36px; } .cf-title { font-size: 40px; } .cf-contacts { grid-template-columns: 1fr; gap: 16px; } }
        @media (min-width: 1200px) { .cf-section { padding: 100px 80px; } .cf-title { font-size: 44px; } }
      `}</style>

      <section className="cf-section">
        <div className="cf-wrapper">

          {/* LEFT — Info */}
          <div className="cf-info">
            <div className="cf-eyebrow">✦ Get In Touch</div>
            <h2 className="cf-title">Let's Chat</h2>
            <p className="cf-subtitle">
              For all enquiries please fill out our contact form and we'll be
              in touch with you shortly to discuss your enquiry.
            </p>
            <div className="cf-contacts">
              {contactItems.map((item) => (
                <div key={item.id} className="cf-contact-item">
                  {item.icon(item.id)}
                  <div>
                    <p className="cf-contact-label">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="cf-contact-value">{item.value}</a>
                    ) : (
                      <p className="cf-contact-value">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="cf-form-wrap">
            <h3 className="cf-form-title">Send Us a Message</h3>

            {submitted && (
              <div className="cf-success">
                ✅ Message sent! Opening WhatsApp...
              </div>
            )}

            <div className="cf-row">
              <div className="cf-field">
                <label style={labelStyle}>First Name</label>
                <input className="cf-input" type="text" placeholder="John"
                  value={formData.firstName}
                  onChange={e => setFormData({ ...formData, firstName: e.target.value })} />
              </div>
              <div className="cf-field">
                <label style={labelStyle}>Last Name</label>
                <input className="cf-input" type="text" placeholder="Smith"
                  value={formData.lastName}
                  onChange={e => setFormData({ ...formData, lastName: e.target.value })} />
              </div>
            </div>

            <div className="cf-row">
              <div className="cf-field">
                <label style={labelStyle}>Email *</label>
                <input className="cf-input" type="email" placeholder="john@example.com"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>
              <div className="cf-field">
                <label style={labelStyle}>Phone Number</label>
                <input className="cf-input" type="tel" placeholder="+61 400 000 000"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
            </div>

            <div className="cf-row" style={{ marginBottom: "16px" }}>
              <div className="cf-field">
                <label style={labelStyle}>Location</label>
                <input className="cf-input" type="text" placeholder="Sydney, NSW"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })} />
              </div>
              <div className="cf-field">
                <label style={labelStyle}>Interested In</label>
                <select className="cf-select" value={formData.interestedIn}
                  onChange={e => setFormData({ ...formData, interestedIn: e.target.value })}>
                  <option value="">Please Select</option>
                  <option value="facilities">Facilities Management</option>
                  <option value="asset">Asset Management</option>
                  <option value="risk">Risk Management</option>
                  <option value="project">Project Management</option>
                </select>
              </div>
            </div>

            <div className="cf-field" style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>Message</label>
              <textarea className="cf-textarea" placeholder="Tell us about your enquiry..."
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })} />
            </div>

            <button className="cf-submit" onClick={handleSubmit}>
              Send Message on WhatsApp →
            </button>
          </div>

        </div>
      </section>
    </>
  );
}