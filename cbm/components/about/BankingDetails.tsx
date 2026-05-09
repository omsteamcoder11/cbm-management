"use client";
import Image from "next/image";
import { useForm } from "./FormContext";

interface BankingDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

export default function BankingDetails({ onBack, onNext }: BankingDetailsProps) {
  // 1. Connect to the global form state
  const { form, set } = useForm();

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '20px 10px', // Reduced padding for better mobile fit
      fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="bd-card">
          <div style={{ marginBottom: '40px' }}>
            <Image 
              src="/logos/cbm2.webp" 
              alt="CBM Group" 
              width={350} 
              height={100} 
              priority
              style={{ objectFit: 'contain', marginLeft: '-10px', maxWidth: '100%', height: 'auto' }} 
            />
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
            Banking Details
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '40px' }}>
            Please ensure details are accurate for payment processing.
          </p>

          <style>{`
            .bd-card {
              background: #ffffff; 
              border-radius: 8px; 
              padding: 50px;
              box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
            }
            .bd-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 24px;
              margin-bottom: 24px;
            }
            .bd-label {
              display: block;
              font-size: 0.9rem;
              font-weight: 600;
              color: #334155;
              margin-bottom: 6px;
            }
            .bd-input {
              width: 100%;
              height: 48px;
              padding: 0 14px;
              border: 1px solid #cbd5e1;
              border-radius: 4px;
              font-size: 1rem;
              outline: none;
              background: #f8fafc;
              box-sizing: border-box;
              transition: border-color 0.2s;
            }
            .bd-input:focus { border-color: #1e3a8a; background: #fff; }
            
            .nav-buttons {
              display: flex;
              justify-content: space-between;
              gap: 16px;
              margin-top: 20px;
            }

            @media (max-width: 640px) {
              .bd-card { padding: 24px 16px; }
              .bd-grid { grid-template-columns: 1fr; gap: 16px; }
              .nav-buttons { flex-direction: column-reverse; }
              .nav-buttons button { width: 100%; height: 50px !important; }
              h1 { font-size: 1.5rem !important; }
            }
          `}</style>

          {/* Row 1: Bank Name & Account Name */}
          <div className="bd-grid">
            <div>
              <label className="bd-label">Bank Name</label>
              <input 
                type="text" 
                className="bd-input" 
                value={form.bankName || ""} 
                onChange={(e) => set("bankName", e.target.value)}
                placeholder="e.g. CommBank"
              />
            </div>
            <div>
              <label className="bd-label">Account Name</label>
              <input 
                type="text" 
                className="bd-input" 
                value={form.accountName || ""} 
                onChange={(e) => set("accountName", e.target.value)}
                placeholder="e.g. John Citizen"
              />
            </div>
          </div>

          {/* Row 2: BSB & Account Number */}
          <div className="bd-grid">
            <div>
              <label className="bd-label">BSB Number<span style={{ color: '#ef4444' }}>*</span></label>
              <input 
                type="text" 
                className="bd-input" 
                value={form.bsbNumber || ""} 
                onChange={(e) => set("bsbNumber", e.target.value)}
                placeholder="000-000"
              />
            </div>
            <div>
              <label className="bd-label">AU Account Number<span style={{ color: '#ef4444' }}>*</span></label>
              <input 
                type="text" 
                className="bd-input" 
                value={form.auAccountNumber || ""} 
                onChange={(e) => set("auAccountNumber", e.target.value)}
                placeholder="12345678"
              />
            </div>
          </div>

          {/* Progress Bar */}
          <div style={{ marginBottom: '40px', marginTop: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.85rem', color: '#1e3a8a', marginBottom: '8px' }}>
              <span>Readiness</span>
              <span>50%</span>
            </div>
            <div style={{ height: '8px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '50%', background: '#1e3a8a', transition: 'width 0.4s ease' }}></div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="nav-buttons">
            <button onClick={onBack} style={{
              height: '56px', padding: '0 40px', background: 'transparent',
              color: '#1e3a8a', border: '2px solid #1e3a8a', borderRadius: '4px',
              fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer'
            }}>Previous</button>
            
            <button onClick={onNext} style={{
              height: '56px', padding: '0 40px', background: '#1e3a8a',
              color: '#fff', border: 'none', borderRadius: '4px',
              fontWeight: 700, fontSize: '1.1rem', cursor: 'pointer'
            }}>Next Step</button>
          </div>
        </div>
      </div>
    </div>
  );
}