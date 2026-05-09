"use client";
import { useState } from "react";
import Image from "next/image";
import { useForm } from "./FormContext";

const COUNTRIES_DIAL = [
  { code: "AU", dial: "+61" }, { code: "IN", dial: "+91" },
  { code: "US", dial: "+1" }, { code: "GB", dial: "+44" },
  { code: "CA", dial: "+1" }, { code: "NZ", dial: "+64" },
  { code: "SG", dial: "+65" }, { code: "AE", dial: "+971" },
];

const BUSINESS_STRUCTURES = [
  "Sole Trader", "Partnership", "Private Limited Company",
  "Public Limited Company", "LLP", "Trust", "Other",
];

const COUNTRY_LIST = [
  "Australia", "India", "United States", "United Kingdom",
  "Canada", "New Zealand", "Singapore", "United Arab Emirates",
];

interface ContractorFormProps {
  onNext: () => void;
}

export default function ContractorForm({ onNext }: ContractorFormProps) {
  const { form, set } = useForm();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.businessName.trim()) e.businessName = "Business name is required";
    if (!form.businessStructure) e.businessStructure = "Please select a business structure";
    if (!form.companyCountry) e.companyCountry = "Please select a country";
    if (!form.gstVatRegistered) e.gstVatRegistered = "Please select an option";
    if (!form.primaryFirstName.trim()) e.primaryFirstName = "First name is required";
    if (!form.primaryLastName.trim()) e.primaryLastName = "Last name is required";
    if (!form.primaryEmail.trim()) e.primaryEmail = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.primaryEmail)) e.primaryEmail = "Invalid email address";
    if (!form.primaryPhone.trim()) e.primaryPhone = "Phone number is required";
    else if (!/^\d{7,15}$/.test(form.primaryPhone)) e.primaryPhone = "Invalid phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  const requiredFields = [
    "businessName", "businessStructure", "companyCountry", "gstVatRegistered",
    "primaryFirstName", "primaryLastName", "primaryEmail", "primaryPhone",
  ];
  const filledCount = requiredFields.filter(f => {
    const v = form[f as keyof typeof form];
    return typeof v === "string" ? v.trim() !== "" : Boolean(v);
  }).length;
  const progress = Math.max(12, Math.round((filledCount / requiredFields.length) * 100));

  const inputStyle = (field: string) => ({
    height: '48px', padding: '0 14px',
    border: `1px solid ${errors[field] ? '#ef4444' : '#cbd5e1'}`,
    borderRadius: '4px', fontSize: '1rem', outline: 'none',
    background: '#fff', width: '100%', boxSizing: 'border-box' as const,
    transition: 'border-color 0.2s',
  });

  const selectStyle = (field: string) => ({
    ...inputStyle(field), background: '#fff', cursor: 'pointer',
  });

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '40px 15px', fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <style>{`
        .cf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }
        .cf-grid-full { grid-template-columns: 1fr; }
        .cf-group { display: flex; flex-direction: column; gap: 6px; }
        .cf-label { font-size: 0.95rem; font-weight: 500; color: #334155; }
        .cf-error { font-size: 0.8rem; color: #ef4444; margin-top: 2px; }
        .cf-phone-wrap { display: flex; border: 1px solid #cbd5e1; border-radius: 4px; overflow: hidden; height: 48px; }
        .cf-phone-wrap.error { border-color: #ef4444; }
        .cf-dial { border: none; background: #f8fafc; padding: 0 10px; font-weight: 500; border-right: 1px solid #cbd5e1; outline: none; cursor: pointer; }
        .cf-phone-num { border: none; flex: 1; padding: 0 12px; outline: none; font-size: 1rem; }
        .cf-section-h { font-size: 1.15rem; font-weight: 700; color: #1e3a8a; margin: 36px 0 20px; }
        .cf-toggle { display: flex; align-items: center; gap: 12px; margin: 24px 0; cursor: pointer; color: #334155; font-size: 0.95rem; }
        .cf-btn { width: 100%; height: 56px; background: #1e3a8a; color: #fff; border: none; border-radius: 4px; font-weight: 700; font-size: 1.1rem; margin-top: 30px; cursor: pointer; }
        .cf-btn:disabled { background: #cbd5e1; cursor: not-allowed; }
        .cf-progress-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 0.9rem; color: #1e3a8a; margin-bottom: 10px; }
        .cf-progress-track { height: 10px; background: #e2e8f0; border-radius: 5px; overflow: hidden; }
        .cf-progress-bar { height: 100%; background: #1e3a8a; transition: width 0.4s ease; }
        @media (max-width: 640px) {
          .cf-grid { grid-template-columns: 1fr; }
          .cf-card { padding: 30px 20px !important; }
        }
      `}</style>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="cf-card" style={{
          background: '#fff', borderRadius: '8px', padding: '50px',
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
        }}>
          <div style={{ marginBottom: '40px' }}>
            <Image src="/logos/cbm2.webp" alt="CBM" width={350} height={100} priority
              style={{ objectFit: 'contain', marginLeft: '-10px', maxWidth: '100%', height: 'auto' }} />
          </div>

          <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
            Register Your Business with CBM!
          </h1>
          <p style={{ color: '#64748b', marginBottom: '36px', fontSize: '1rem', lineHeight: 1.6 }}>
            Please provide all details required to register your business with us.
          </p>

          <h2 className="cf-section-h">Contact and Business Details</h2>

          <div className="cf-grid cf-grid-full">
            <div className="cf-group">
              <label className="cf-label">Business Name<span style={{ color: '#ef4444' }}>*</span></label>
              <input style={inputStyle('businessName')} value={form.businessName}
                onChange={e => set("businessName", e.target.value)} />
              {errors.businessName && <span className="cf-error">{errors.businessName}</span>}
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group">
              <label className="cf-label">Business Structure<span style={{ color: '#ef4444' }}>*</span></label>
              <select style={selectStyle('businessStructure')} value={form.businessStructure}
                onChange={e => set("businessStructure", e.target.value)}>
                <option value=""></option>
                {BUSINESS_STRUCTURES.map(s => <option key={s}>{s}</option>)}
              </select>
              {errors.businessStructure && <span className="cf-error">{errors.businessStructure}</span>}
            </div>
            <div className="cf-group">
              <label className="cf-label">Company Country<span style={{ color: '#ef4444' }}>*</span></label>
              <select style={selectStyle('companyCountry')} value={form.companyCountry}
                onChange={e => set("companyCountry", e.target.value)}>
                <option value=""></option>
                {COUNTRY_LIST.map(c => <option key={c}>{c}</option>)}
              </select>
              {errors.companyCountry && <span className="cf-error">{errors.companyCountry}</span>}
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group">
              <label className="cf-label">GST / VAT Registered?<span style={{ color: '#ef4444' }}>*</span></label>
              <select style={selectStyle('gstVatRegistered')} value={form.gstVatRegistered}
                onChange={e => set("gstVatRegistered", e.target.value)}>
                <option value=""></option>
                <option>Yes</option>
                <option>No</option>
              </select>
              {errors.gstVatRegistered && <span className="cf-error">{errors.gstVatRegistered}</span>}
            </div>
            <div className="cf-group">
              <label className="cf-label">Number of Employees</label>
              <input style={inputStyle('numberOfEmployees')} type="number"
                value={form.numberOfEmployees} onChange={e => set("numberOfEmployees", e.target.value)} />
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group">
              <label className="cf-label">Primary Contact First Name<span style={{ color: '#ef4444' }}>*</span></label>
              <input style={inputStyle('primaryFirstName')} value={form.primaryFirstName}
                onChange={e => set("primaryFirstName", e.target.value)} />
              {errors.primaryFirstName && <span className="cf-error">{errors.primaryFirstName}</span>}
            </div>
            <div className="cf-group">
              <label className="cf-label">Primary Contact Last Name<span style={{ color: '#ef4444' }}>*</span></label>
              <input style={inputStyle('primaryLastName')} value={form.primaryLastName}
                onChange={e => set("primaryLastName", e.target.value)} />
              {errors.primaryLastName && <span className="cf-error">{errors.primaryLastName}</span>}
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group">
              <label className="cf-label">Primary Email<span style={{ color: '#ef4444' }}>*</span></label>
              <input style={inputStyle('primaryEmail')} type="email" value={form.primaryEmail}
                onChange={e => set("primaryEmail", e.target.value)} />
              {errors.primaryEmail && <span className="cf-error">{errors.primaryEmail}</span>}
            </div>
            <div className="cf-group">
              <label className="cf-label">Primary Phone Number<span style={{ color: '#ef4444' }}>*</span></label>
              <div className={`cf-phone-wrap ${errors.primaryPhone ? 'error' : ''}`}>
                <select className="cf-dial" value={form.primaryDialCode}
                  onChange={e => set("primaryDialCode", e.target.value)}>
                  {COUNTRIES_DIAL.map(d => <option key={d.code} value={d.dial}>{d.code} {d.dial}</option>)}
                </select>
                <input className="cf-phone-num" value={form.primaryPhone}
                  onChange={e => set("primaryPhone", e.target.value)} />
              </div>
              {errors.primaryPhone && <span className="cf-error">{errors.primaryPhone}</span>}
            </div>
          </div>

          <label className="cf-toggle">
            <input type="checkbox" checked={form.primaryContactDifferent as boolean}
              onChange={e => set("primaryContactDifferent", e.target.checked)} />
            Business owner is different from primary contact
          </label>

          {form.primaryContactDifferent && (
            <>
              <h2 className="cf-section-h">Accounts / Owner Contact Details</h2>
              <div className="cf-grid">
                <div className="cf-group">
                  <label className="cf-label">First Name</label>
                  <input style={inputStyle('accountsFirstName')} value={form.accountsFirstName}
                    onChange={e => set("accountsFirstName", e.target.value)} />
                </div>
                <div className="cf-group">
                  <label className="cf-label">Last Name</label>
                  <input style={inputStyle('accountsLastName')} value={form.accountsLastName}
                    onChange={e => set("accountsLastName", e.target.value)} />
                </div>
              </div>
              <div className="cf-grid">
                <div className="cf-group">
                  <label className="cf-label">Accounts Email</label>
                  <input style={inputStyle('accountsEmail')} value={form.accountsEmail}
                    onChange={e => set("accountsEmail", e.target.value)} />
                </div>
                <div className="cf-group">
                  <label className="cf-label">Accounts Phone</label>
                  <div className="cf-phone-wrap">
                    <select className="cf-dial" value={form.accountsDialCode}
                      onChange={e => set("accountsDialCode", e.target.value)}>
                      {COUNTRIES_DIAL.map(d => <option key={d.code} value={d.dial}>{d.code} {d.dial}</option>)}
                    </select>
                    <input className="cf-phone-num" value={form.accountsPhone}
                      onChange={e => set("accountsPhone", e.target.value)} />
                  </div>
                </div>
              </div>
            </>
          )}

          <h2 className="cf-section-h">Company Details</h2>
          <div className="cf-grid cf-grid-full">
            <div className="cf-group">
              <label className="cf-label">Website URL</label>
              <input style={inputStyle('websiteUrl')} placeholder="https://" value={form.websiteUrl}
                onChange={e => set("websiteUrl", e.target.value)} />
            </div>
            <div className="cf-group">
              <label className="cf-label">Street Address</label>
              <input style={inputStyle('streetAddress')} value={form.streetAddress}
                onChange={e => set("streetAddress", e.target.value)} />
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group">
              <label className="cf-label">City</label>
              <input style={inputStyle('city')} value={form.city}
                onChange={e => set("city", e.target.value)} />
            </div>
            <div className="cf-group">
              <label className="cf-label">State / Region</label>
              <input style={inputStyle('stateRegion')} value={form.stateRegion}
                onChange={e => set("stateRegion", e.target.value)} />
            </div>
          </div>

          <div className="cf-grid">
            <div className="cf-group" style={{ maxWidth: '200px' }}>
              <label className="cf-label">Postcode / ZIP</label>
              <input style={inputStyle('postZipCode')} value={form.postZipCode}
                onChange={e => set("postZipCode", e.target.value)} />
            </div>
          </div>

          <div style={{ marginTop: '40px' }}>
            <div className="cf-progress-header">
              <span>Readiness</span><span>{progress}%</span>
            </div>
            <div className="cf-progress-track">
              <div className="cf-progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <button className="cf-btn" onClick={handleNext}>Next</button>
        </div>
      </div>
    </div>
  );
}