"use client";
import { useRef } from "react";
import Image from "next/image";
import { useForm } from "./FormContext";

interface PricingDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

export default function PricingDetails({ onBack, onNext }: PricingDetailsProps) {
  const { form, set } = useForm();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      set("rateCardFile", e.target.files[0].name);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '20px 10px', fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <style>{`
        .pricing-card {
          background: #ffffff; 
          border-radius: 8px; 
          padding: 50px;
          box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
          max-width: 800px;
          margin: 0 auto;
        }
        .pricing-grid {
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          gap: 24px; 
          margin-bottom: 24px;
        }
        .file-upload-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 48px;
          padding: 0 20px;
          background: #f8fafc;
          border: 1px dashed #cbd5e1;
          border-radius: 4px;
          color: #334155;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .file-upload-btn:hover {
          background: #f1f5f9;
          border-color: #1e3a8a;
        }
        @media (max-width: 600px) {
          .pricing-card { padding: 25px 15px; }
          .pricing-grid { grid-template-columns: 1fr; gap: 15px; }
          .nav-buttons { flex-direction: column; gap: 10px; }
          .nav-buttons button { width: 100%; }
          h1 { font-size: 1.5rem !important; }
        }
      `}</style>

      <div className="pricing-card">
        <div style={{ marginBottom: '40px' }}>
          <Image src="/logos/cbm2.webp" alt="CBM Group" width={350} height={100} priority style={{ objectFit: 'contain', marginLeft: '-10px', maxWidth: '100%' }} />
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>Pricing Details</h1>
        <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '40px' }}>Excluding GST</p>

        <div className="pricing-grid">
          {[
            { label: 'Normal Hourly Rate', key: 'normalRate' },
            { label: 'Routine Maintenance Rate', key: 'maintenanceRate' },
            { label: 'After Hours Rate', key: 'afterHoursRate' },
            { label: 'Public Holiday Rate', key: 'holidayRate' },
          ].map(({ label, key }) => (
            <div key={key}>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
                {label}<span style={{ color: '#ef4444' }}>*</span>
              </label>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>NOTE: Enter number only</p>
              <input 
                type="number" 
                value={form[key as keyof typeof form] || ""}
                onChange={(e) => set(key as keyof typeof form, e.target.value)}
                style={{
                  width: '100%', height: '48px', padding: '0 14px',
                  border: '1px solid #cbd5e1', borderRadius: '4px',
                  fontSize: '1rem', outline: 'none', background: '#f8fafc', boxSizing: 'border-box'
                }} 
              />
            </div>
          ))}
        </div>

        <div className="pricing-grid" style={{ marginBottom: '32px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
              Dollar Per Km<span style={{ color: '#ef4444' }}>*</span>
            </label>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>NOTE: For outside your service area. Enter number only.</p>
            <input 
              type="number" 
              value={form.dollarPerKm || ""} 
              onChange={(e) => set("dollarPerKm", e.target.value)}
              style={{
                width: '100%', height: '48px', padding: '0 14px',
                border: '1px solid #cbd5e1', borderRadius: '4px',
                fontSize: '1rem', outline: 'none', background: '#f8fafc', boxSizing: 'border-box'
              }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
              Other Pricing Details
            </label>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px' }}>CBM cannot accept admin fees. Service/callout fees are only accepted for urgent or after hours.</p>
            <textarea 
              value={form.otherPricingDetails || ""} 
              onChange={(e) => set("otherPricingDetails", e.target.value)}
              style={{
                width: '100%', padding: '12px 14px',
                border: '1px solid #cbd5e1', borderRadius: '4px',
                fontSize: '0.95rem', minHeight: '100px', outline: 'none',
                resize: 'vertical', background: '#f8fafc', boxSizing: 'border-box'
              }} 
            />
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>Rate Card</label>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '12px' }}>Please upload your rate card if applicable.</p>
          
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <button 
              type="button"
              onClick={triggerFileSelect}
              className="file-upload-btn"
            >
              Choose File
            </button>
            <span style={{ fontSize: '0.9rem', color: form.rateCardFile ? '#1e3a8a' : '#94a3b8', fontWeight: form.rateCardFile ? 600 : 400 }}>
              {form.rateCardFile || "No file chosen"}
            </span>
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '10px' }}>
            <span>Readiness</span>
            <span>37%</span>
          </div>
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '37%', background: '#1e3a8a', transition: 'width 0.4s ease' }}></div>
          </div>
        </div>

        <div className="nav-buttons" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{
            height: '56px', padding: '0 40px', background: '#1e3a8a',
            color: '#fff', border: 'none', borderRadius: '4px',
            fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer'
          }}>Previous</button>
          <button onClick={onNext} style={{
            height: '56px', padding: '0 40px', background: '#1e3a8a',
            color: '#fff', border: 'none', borderRadius: '4px',
            fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer'
          }}>Next</button>
        </div>
      </div>
    </div>
  );
}