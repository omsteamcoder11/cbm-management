"use client";
import Image from "next/image";
import { useRef } from "react";
import { useForm } from "./FormContext";

interface TradeLicencesProps {
  onBack: () => void;
  onNext: () => void;
}

const LICENCE_TYPES = [
  "Builder", "Electrician", "Plumber", "Carpenter", "Painter", "Glazier",
  "HVAC", "Landscaper", "Plasterer", "Roof Plumber", "Drainer", "Gasfitter",
  "LP Gasfitter", "Minor Maintenance", "Security", "Pest Control",
  "Contractor Licence", "Joiner", "Asbestos", "Cabler", "Commercial Fitout",
  "Fencing", "EWP Operator Licence Yellow Card"
];

const LICENCE_LABELS: Record<number, string> = {
  1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth"
};

function LicenceBlock({ index }: { index: number }) {
  const { form, set } = useForm();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const licences = form.tradeLicences || [{}, {}, {}, {}, {}];
  const data = licences[index] || {};
  const isEnabled = !!data.active; // ALL blocks require checkbox tick

  const updateEntry = (fields: any) => {
    const updatedList = [...licences];
    updatedList[index] = { ...updatedList[index], ...fields };
    set("tradeLicences", updatedList);
  };

  const toggleType = (type: string) => {
    const currentTypes = data.selectedTypes || [];
    const newTypes = currentTypes.includes(type)
      ? currentTypes.filter((t: string) => t !== type)
      : [...currentTypes, type];
    updateEntry({ selectedTypes: newTypes });
  };

  return (
    <div className="licence-section">
      <div className="section-title">Trade Licence {index + 1}</div>

      {/* ALL licences now have the toggle checkbox */}
      <label className="toggle-container">
        <input
          type="checkbox"
          checked={!!data.active}
          onChange={(e) => updateEntry({ active: e.target.checked })}
          className="styled-checkbox"
          style={{ width: '18px', height: '18px', accentColor: '#1e3a8a', cursor: 'pointer' }}
        />
        <span>I want to add a {LICENCE_LABELS[index + 1]} Trade Licence</span>
      </label>

      {/* Details only show when ticked */}
      {isEnabled && (
        <div className="fade-in">
          <label className="tl-label">Trade Licence Type</label>
          <div className="type-selection-grid">
            {LICENCE_TYPES.map((t) => (
              <label key={t} className="type-checkbox-label">
                <input
                  type="checkbox"
                  checked={(data.selectedTypes || []).includes(t)}
                  onChange={() => toggleType(t)}
                  style={{ accentColor: '#1e3a8a' }}
                />
                <span>{t}</span>
              </label>
            ))}
          </div>

          <div className="tl-grid">
            <div className="input-group">
              <label className="tl-label">Contractor Name</label>
              <input
                type="text"
                className="tl-input"
                value={data.contractorName || ""}
                onChange={(e) => updateEntry({ contractorName: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="tl-label">Trade Licence Number</label>
              <input
                type="text"
                className="tl-input"
                value={data.licenceNumber || ""}
                onChange={(e) => updateEntry({ licenceNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="tl-grid">
            <div className="input-group">
              <label className="tl-label">Expiry Date</label>
              <input
                type="text"
                className="tl-input"
                placeholder="DD / MM / YYYY"
                value={data.expiryDate || ""}
                onChange={(e) => updateEntry({ expiryDate: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label className="tl-label">Attachment</label>
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={(e) => updateEntry({ fileName: e.target.files?.[0]?.name })}
              />
              <div className="file-dropzone" onClick={() => fileInputRef.current?.click()}>
                {data.fileName || "Click to upload document"}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TradeLicences({ onBack, onNext }: TradeLicencesProps) {
  return (
    <div className="page-wrapper">
      <style>{`
        .page-wrapper {
          position: fixed; top: 0; left: 0; width: 100%; height: 100%;
          background: #f1f5f9; z-index: 10000; overflow-y: auto;
          padding: 20px 15px; font-family: 'Inter', sans-serif;
        }
        .main-card {
          max-width: 850px; margin: 0 auto; background: #fff;
          border-radius: 12px; padding: 40px;
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        }
        .licence-section {
          margin-bottom: 40px; padding-bottom: 30px;
          border-bottom: 1px solid #e2e8f0;
        }
        .section-title {
          font-size: 1.25rem; font-weight: 700;
          color: #1e3a8a; margin-bottom: 16px;
        }
        .toggle-container {
          display: flex; align-items: center; gap: 12px;
          cursor: pointer; margin-bottom: 8px; font-weight: 500;
          color: #334155; font-size: 0.95rem;
          padding: 12px 16px; border-radius: 8px;
          background: #f8fafc; border: 1px solid #e2e8f0;
          transition: border-color 0.2s, background 0.2s;
          user-select: none;
        }
        .toggle-container:hover {
          background: #f0f4ff; border-color: #1e3a8a;
        }
        .tl-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 24px; margin-bottom: 20px;
        }
        .type-selection-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 10px; background: #f8fafc; padding: 15px;
          border-radius: 8px; margin-bottom: 24px;
        }
        .tl-label {
          display: block; font-size: 0.9rem; font-weight: 600;
          color: #334155; margin-bottom: 8px;
        }
        .tl-input {
          width: 100%; height: 48px; padding: 0 14px;
          border: 1px solid #cbd5e1; border-radius: 6px;
          outline: none; background: #fff; transition: border 0.2s;
          box-sizing: border-box;
        }
        .tl-input:focus { border-color: #1e3a8a; }
        .file-dropzone {
          height: 48px; border: 1px dashed #cbd5e1; border-radius: 6px;
          display: flex; align-items: center; padding: 0 14px;
          cursor: pointer; background: #f8fafc;
          font-size: 0.85rem; color: #64748b;
          transition: border-color 0.2s;
        }
        .file-dropzone:hover { border-color: #1e3a8a; }
        .type-checkbox-label {
          display: flex; align-items: center; gap: 8px;
          cursor: pointer; font-size: 0.85rem; color: #334155;
        }
        .btn-container {
          display: flex; justify-content: space-between; margin-top: 40px;
        }
        .nav-btn {
          height: 54px; padding: 0 35px; border-radius: 6px;
          font-weight: 700; cursor: pointer; transition: all 0.2s;
          font-size: 1rem;
        }
        .btn-prev { background: #fff; color: #1e3a8a; border: 2px solid #1e3a8a; }
        .btn-next { background: #1e3a8a; color: #fff; border: none; }
        .btn-next:hover { background: #163080; }
        .fade-in { animation: fadeIn 0.35s ease-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .main-card { padding: 25px 15px; }
          .tl-grid { grid-template-columns: 1fr; gap: 15px; }
          .type-selection-grid { grid-template-columns: 1fr 1fr; }
          .btn-container { flex-direction: column-reverse; gap: 12px; }
          .nav-btn { width: 100%; }
        }
      `}</style>

      <div className="main-card">
        <div style={{ marginBottom: '30px' }}>
          <Image src="/logos/cbm2.webp" alt="CBM Group" width={300} height={80} priority
            style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }} />
        </div>

        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>
          Trade Licences
        </h1>
        <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '40px' }}>
          Please add any trade licences or accreditations.
        </p>

        {[0, 1, 2, 3, 4].map((i) => (
          <LicenceBlock key={i} index={i} />
        ))}

        <div style={{ margin: '40px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '8px' }}>
            <span>Onboarding Progress</span><span>75%</span>
          </div>
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '75%', background: '#1e3a8a', transition: 'width 0.5s ease' }} />
          </div>
        </div>

        <div className="btn-container">
          <button onClick={onBack} className="nav-btn btn-prev">Previous</button>
          <button onClick={onNext} className="nav-btn btn-next">Next Step</button>
        </div>
      </div>
    </div>
  );
}