"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useForm } from "./FormContext";

interface ServiceDetailsProps {
  onBack: () => void;
  onNext: () => void;
}

const SERVICES = [
  "Air Conditioning", "Blinds and awnings", "Bricklaying", "Carpentry / Joinery",
  "Cleaning", "Concreting", "Construction / Major Works", "Data and IT",
  "Door Specialist", "Electrical", "Energy and solar", "Fencing", "Fire",
  "Flooring / Carpeting", "Gardening / Grounds Maintenance", "Glazier / Glass Merchant",
  "Handyman / General Maintenance", "Landscaping", "Locksmith", "Painting",
  "Pest Control", "Plastering", "Plumbing", "Roofing", "Security",
  "Steelwork / Welding", "Tree Services", "Waste Removal", "Engineer's Report",
  "Office Equipment / Furniture / Appliances", "Painting / Plastering",
  "Artificial Turf", "Specialised Service", "Other"
];

const AVAILABILITY_OPTIONS = ["None", "Limited after hours", "24/7"];

export default function ServiceDetails({ onBack, onNext }: ServiceDetailsProps) {
  const { form, set } = useForm();
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const clickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", clickOutside);
    return () => document.removeEventListener("mousedown", clickOutside);
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form?.services || (form.services as string[]).length === 0) e.services = "Required";
    if (!form?.afterHours) e.afterHours = "Required";
    if (!form?.serviceCountries || (form.serviceCountries as string[]).length === 0) e.serviceCountries = "Required";
    if (!form?.serviceTowns?.toString().trim()) e.serviceTowns = "Required";
    if (!form?.servicePostCodes?.toString().trim()) e.servicePostCodes = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  const filteredOptions = AVAILABILITY_OPTIONS.filter(o => 
    o.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: '#f1f5f9', zIndex: 10000, overflowY: 'auto', padding: '20px 10px', fontFamily: "'Inter', sans-serif" }}>
      {/* ADDED RESPONSIVE CSS STYLES */}
      <style>{`
        .form-card { 
            background: #fff; 
            border-radius: 8px; 
            padding: 50px; 
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            max-width: 800px;
            margin: 0 auto;
        }
        .grid-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 32px;
        }
        @media (max-width: 600px) {
            .form-card { padding: 25px 15px; }
            .grid-row { grid-template-columns: 1fr; gap: 15px; }
            h1 { font-size: 1.5rem !important; }
            .nav-buttons { flex-direction: column; gap: 10px; }
            .nav-buttons button { width: 100%; }
        }
      `}</style>

      <div className="form-card">
        <div style={{ marginBottom: '40px' }}>
          <Image src="/logos/cbm2.webp" alt="Logo" width={350} height={100} priority style={{ objectFit: 'contain', maxWidth: '100%' }} />
        </div>

        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: '#334155', marginBottom: '32px' }}>Service Details and Locations</h1>

        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>Services<span style={{ color: '#ef4444' }}>*</span></label>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '16px' }}>Please tick the services that you provide.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px', maxHeight: '250px', overflowY: 'auto', border: `1px solid ${errors.services ? '#ef4444' : '#e2e8f0'}`, padding: '15px', borderRadius: '4px' }}>
            {SERVICES.map(s => (
              <label key={s} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="checkbox" checked={(form?.services as string[] || []).includes(s)} onChange={() => {
                  const prev = (form?.services as string[]) || [];
                  set("services", prev.includes(s) ? prev.filter(i => i !== s) : [...prev, s]);
                }} style={{ width: '18px', height: '18px' }} />
                <span style={{ fontSize: '0.95rem' }}>{s}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid-row">
          <div>
            <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '8px' }}>Other Service</label>
            <input type="text" value={form?.otherService || ""} onChange={(e) => set("otherService", e.target.value)} 
              style={{ width: '100%', height: '48px', padding: '0 14px', border: '1px solid #cbd5e1', borderRadius: '4px', outline: 'none', boxSizing: 'border-box' }} />
          </div>

          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '8px' }}>After Hours Availability<span style={{ color: '#ef4444' }}>*</span></label>
            <div onClick={() => setIsOpen(!isOpen)} 
              style={{ width: '100%', height: '48px', padding: '0 14px', border: `1px solid ${errors.afterHours ? '#ef4444' : '#cbd5e1'}`, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', background: '#fff', boxSizing: 'border-box' }}>
              <span style={{ color: form?.afterHours ? '#334155' : '#94a3b8' }}>{form?.afterHours || "Select option"}</span>
              <span style={{ borderTop: '6px solid #64748b', borderLeft: '5px solid transparent', borderRight: '5px solid transparent' }}></span>
            </div>

            {isOpen && (
              <div style={{ position: 'absolute', top: '80px', left: 0, width: '100%', background: '#fff', border: '1px solid #94a3b8', borderRadius: '4px', zIndex: 50, padding: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', boxSizing: 'border-box' }}>
                <input autoFocus type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}
                  style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '4px', marginBottom: '12px', outline: 'none', boxSizing: 'border-box' }} />
                {filteredOptions.map(opt => (
                  <div key={opt} onClick={() => { set("afterHours", opt); setIsOpen(false); setSearch(""); }}
                    style={{ padding: '8px 4px', cursor: 'pointer', fontSize: '1rem', color: '#334155' }}>
                    {opt}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '12px' }}>Service Country<span style={{ color: '#ef4444' }}>*</span></label>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {["AUS", "NZ", "USA"].map(c => (
              <label key={c} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                <input type="checkbox" checked={(form?.serviceCountries as string[] || []).includes(c)} onChange={() => {
                  const prev = (form?.serviceCountries as string[]) || [];
                  set("serviceCountries", prev.includes(c) ? prev.filter(i => i !== c) : [...prev, c]);
                }} style={{ width: '18px', height: '18px' }} />
                <span style={{ fontSize: '0.95rem' }}>{c}</span>
              </label>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>Service Towns<span style={{ color: '#ef4444' }}>*</span></label>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '8px' }}>Please enter the names of the towns/suburbs you service where no travel charges apply.</p>
          <textarea placeholder="(e.g. Surry Hills, Redfern, Darlinghurst)" value={form?.serviceTowns || ""} onChange={(e) => set("serviceTowns", e.target.value)}
            style={{ width: '100%', padding: '12px', border: `1px solid ${errors.serviceTowns ? '#ef4444' : '#cbd5e1'}`, borderRadius: '4px', minHeight: '100px', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <label style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '4px' }}>Service Post Codes<span style={{ color: '#ef4444' }}>*</span></label>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '8px' }}>Please enter the post codes you service where no travel charges apply.</p>
          <textarea placeholder="(e.g. 2010, 2016)" value={form?.servicePostCodes || ""} onChange={(e) => set("servicePostCodes", e.target.value)}
            style={{ width: '100%', padding: '12px', border: `1px solid ${errors.servicePostCodes ? '#ef4444' : '#cbd5e1'}`, borderRadius: '4px', minHeight: '100px', outline: 'none', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '10px' }}>
            <span>Readiness</span><span>25%</span>
          </div>
          <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '25%', background: '#1e3a8a' }}></div>
          </div>
        </div>

        <div className="nav-buttons" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ height: '56px', padding: '0 40px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 700, cursor: 'pointer' }}>Previous</button>
          <button onClick={handleNext} style={{ height: '56px', padding: '0 40px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 700, cursor: 'pointer' }}>Next</button>
        </div>
      </div>
    </div>
  );
}