"use client";
import { useRef } from "react";
import Image from "next/image";
import { useForm } from "./FormContext";

interface InsuranceDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

export default function InsuranceDetails({ onBack, onNext }: InsuranceDetailsProps) {
  // 1. Hook into global form state
  const { form, set } = useForm();

  // 2. Refs for custom file upload buttons
  const publicLiabilityRef = useRef<HTMLInputElement>(null);
  const workersCompRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      set(field, e.target.files[0].name); // Saving filename to state
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '20px 10px', // Adjusted for mobile
      fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="ins-card">
          <style>{`
            .ins-card {
              background: #ffffff; 
              border-radius: 8px; 
              padding: 50px;
              box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
            }
            .ins-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 24px;
              margin-bottom: 24px;
            }
            .ins-label {
              display: block;
              font-size: 0.95rem;
              font-weight: 600;
              color: #334155;
              margin-bottom: 8px;
            }
            .ins-input {
              width: 100%;
              height: 48px;
              padding: 0 14px;
              border: 1px solid #cbd5e1;
              border-radius: 4px;
              font-size: 1rem;
              outline: none;
              background: #f8fafc;
              box-sizing: border-box;
              color: #334155;
            }
            .ins-input:focus { border-color: #1e3a8a; background: #fff; }
            
            .ins-section-title {
              font-size: 1.25rem;
              font-weight: 700;
              color: #1e3a8a;
              margin: 32px 0 16px;
              border-bottom: 1px solid #e2e8f0;
              padding-bottom: 8px;
            }
            
            .custom-file-btn {
              display: inline-flex;
              align-items: center;
              padding: 10px 16px;
              background: #f1f5f9;
              border: 1px dashed #cbd5e1;
              border-radius: 4px;
              cursor: pointer;
              font-size: 0.9rem;
              color: #475569;
              transition: all 0.2s;
            }
            .custom-file-btn:hover { background: #e2e8f0; border-color: #1e3a8a; }

            .nav-buttons {
              display: flex;
              justify-content: space-between;
              gap: 16px;
              margin-top: 40px;
            }

            @media (max-width: 640px) {
              .ins-card { padding: 30px 15px !important; }
              .ins-grid { grid-template-columns: 1fr; gap: 16px; }
              .nav-buttons { flex-direction: column-reverse; }
              .nav-buttons button { width: 100%; height: 50px !important; }
              h1 { font-size: 1.5rem !important; }
            }
          `}</style>

          <div style={{ marginBottom: '40px' }}>
            <Image src="/logos/cbm2.webp" alt="CBM Group" width={350} height={100} priority style={{ objectFit: 'contain', marginLeft: '-10px', maxWidth: '100%', height: 'auto' }} />
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>Insurances</h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '32px' }}>Please indicate your insurances below.</p>

          {/* Public Liability */}
          <div className="ins-section-title">Public Liability</div>
          <div className="ins-grid">
            <div>
              <label className="ins-label">Expiry Date<span style={{ color: '#ef4444' }}>*</span></label>
              <input
                type="text"
                className="ins-input"
                placeholder="DD / MM / YYYY"
                value={form.publicLiabilityExpiry || ""}
                onChange={(e) => set("publicLiabilityExpiry", e.target.value)}
              />
            </div>
            <div>
              <label className="ins-label">Insurance Amount ($)<span style={{ color: '#ef4444' }}>*</span></label>
              <input 
                type="text" 
                className="ins-input" 
                placeholder="e.g. 20,000,000"
                value={form.publicLiabilityAmount || ""}
                onChange={(e) => set("publicLiabilityAmount", e.target.value)}
              />
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label className="ins-label">Public Liability Attachment<span style={{ color: '#ef4444' }}>*</span></label>
            <input type="file" ref={publicLiabilityRef} style={{ display: 'none' }} onChange={(e) => handleFileChange("plAttachment", e)} />
            <div className="custom-file-btn" onClick={() => publicLiabilityRef.current?.click()}>
              {form.plAttachment || "Choose File..."}
            </div>
          </div>

          {/* Workers Compensation */}
          <div className="ins-section-title">Workers Compensation</div>
          <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '20px' }}>If you have 1 or more employees, please add insurance.</p>

          <div className="ins-grid">
            <div>
              <label className="ins-label">Expiry Date</label>
              <input
                type="text"
                className="ins-input"
                placeholder="DD / MM / YYYY"
                value={form.workersCompExpiry || ""}
                onChange={(e) => set("workersCompExpiry", e.target.value)}
              />
            </div>
            <div>
              <label className="ins-label">Attachment</label>
              <input type="file" ref={workersCompRef} style={{ display: 'none' }} onChange={(e) => handleFileChange("wcAttachment", e)} />
              <div className="custom-file-btn" onClick={() => workersCompRef.current?.click()} style={{ width: '100%', boxSizing: 'border-box' }}>
                {form.wcAttachment || "Choose File..."}
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="ins-section-title">Additional Options</div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', cursor: 'pointer' }}>
            <input 
                type="checkbox" 
                checked={form.addAccidentSickness || false} 
                onChange={(e) => set("addAccidentSickness", e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#1e3a8a' }} 
            />
            <span style={{ fontSize: '0.95rem', color: '#334155' }}>I want to add Individual Accident and Sickness Insurance</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px', cursor: 'pointer' }}>
            <input 
                type="checkbox" 
                checked={form.addProfessionalIndemnity || false} 
                onChange={(e) => set("addProfessionalIndemnity", e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: '#1e3a8a' }} 
            />
            <span style={{ fontSize: '0.95rem', color: '#334155' }}>I want to add Professional Indemnity Insurance</span>
          </label>

          {/* Progress Bar */}
          <div style={{ marginBottom: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '10px' }}>
              <span>Readiness</span>
              <span>62%</span>
            </div>
            <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '62%', background: '#1e3a8a', transition: 'width 0.4s ease' }} />
            </div>
          </div>

          {/* Buttons */}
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