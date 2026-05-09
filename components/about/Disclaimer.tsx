"use client";
import Image from "next/image";
import { useForm } from "./FormContext"; // Syncing with your global state

interface DisclaimerProps {
  onBack: () => void;
  onNext: () => void;
}

export default function Disclaimer({ onBack, onNext }: DisclaimerProps) {
  const { form, set } = useForm();

  // Helper to handle input changes and persist to context
  const updateField = (field: string, value: any) => {
    set("disclaimer", { ...form.disclaimer, [field]: value });
  };

  const disclaimerData = form.disclaimer || { firstName: "", lastName: "", agreed: false };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '20px 10px', fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="disc-card">
          <style>{`
            .disc-card {
              background: #ffffff; borderRadius: 8px; padding: 50px;
              box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
            }
            .disc-diagram {
              display: flex; border-radius: 12px; overflow: hidden;
              margin: 32px 0; min-height: 440px; border: 1px solid #e2e8f0;
            }
            .disc-sidebar {
              background: #1e3a8a; color: white; padding: 40px 25px;
              font-size: 0.9rem; line-height: 1.6; flex: 0 0 180px;
              display: flex; align-items: center; text-align: center;
            }
            .disc-main {
              flex: 1; background: #f8fafc; padding: 32px 24px;
              position: relative; min-height: 440px;
            }
            .disc-center-box {
              position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
              border: 2px solid #1e3a8a; border-radius: 8px; padding: 16px 20px;
              text-align: center; background: white; font-weight: 800;
              color: #1e3a8a; font-size: 0.95rem; z-index: 2; box-shadow: 0 4px 12px rgba(30,58,138,0.1);
            }
            .disc-spoke {
              position: absolute; display: flex; flex-direction: column;
              align-items: center; text-align: center; width: 150px; transition: transform 0.3s ease;
            }
            .disc-spoke:hover { transform: scale(1.05); }
            .disc-spoke-icon {
              width: 44px; height: 44px; background: #22c55e; border-radius: 50%;
              display: flex; align-items: center; justify-content: center;
              font-size: 1.2rem; margin-bottom: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }
            .disc-spoke-title { font-weight: 700; color: #15803d; font-size: 0.85rem; margin-bottom: 4px; }
            .disc-spoke-desc { font-size: 0.7rem; color: #64748b; line-height: 1.3; }
            
            .disc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 16px; }
            .disc-label { display: block; font-size: 0.9rem; font-weight: 600; color: #334155; margin-bottom: 8px; }
            .disc-input {
              width: 100%; height: 48px; padding: 0 14px; border: 1px solid #cbd5e1;
              border-radius: 6px; font-size: 1rem; background: #fff; box-sizing: border-box; transition: all 0.2s;
            }
            .disc-input:focus { border-color: #1e3a8a; box-shadow: 0 0 0 3px rgba(30,58,138,0.1); outline: none; }
            
            .nav-buttons { display: flex; justify-content: space-between; gap: 16px; margin-top: 40px; }
            .disc-btn {
              height: 56px; padding: 0 40px; border-radius: 6px; font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.2s;
            }
            .btn-back { background: transparent; color: #1e3a8a; border: 2px solid #1e3a8a; }
            .btn-submit { background: #1e3a8a; color: #fff; border: none; }
            .btn-submit:hover { background: #1e3e9a; }

            .disc-spokes-mobile { display: none; }

            @media (max-width: 768px) {
              .disc-card { padding: 30px 15px !important; }
              .disc-diagram { flex-direction: column; min-height: unset; border: none; }
              .disc-sidebar { flex: unset; padding: 25px; border-radius: 12px; }
              .disc-main { display: none; }
              .disc-spokes-mobile { display: flex; flex-direction: column; gap: 16px; padding: 24px 0; }
              .disc-spoke-mobile-row { display: flex; align-items: flex-start; gap: 12px; padding: 12px; background: #f8fafc; border-radius: 8px; }
              .disc-grid { grid-template-columns: 1fr; gap: 16px; }
              .nav-buttons { flex-direction: column-reverse; }
              .disc-btn { width: 100%; }
            }
          `}</style>

          {/* Logo */}
          <div style={{ marginBottom: '40px' }}>
            <Image src="/logos/cbm2.webp" alt="CBM Group" width={300} height={80} priority
              style={{ objectFit: 'contain', maxWidth: '100%', height: 'auto' }} />
          </div>

          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1e293b', marginBottom: '8px' }}>Disclaimer</h1>

          {/* Desktop Diagram */}
          <div className="disc-diagram">
            <div className="disc-sidebar">
              <p>At CBM Facilities Group, we value professionalism and quality. By partnering with us, you agree to uphold these standards.</p>
            </div>
            <div className="disc-main">
              <div className="disc-center-box">Trade Partner<br />Agreement</div>
              <div className="disc-spoke" style={{ top: '5%', left: '25%', transform: 'translateX(-50%)' }}>
                <div className="disc-spoke-icon">🤝</div>
                <div className="disc-spoke-title">Communication</div>
                <div className="disc-spoke-desc">Updates on site exit via our channels.</div>
              </div>
              <div className="disc-spoke" style={{ top: '5%', right: '2%' }}>
                <div className="disc-spoke-icon">⚡</div>
                <div className="disc-spoke-title">Responsiveness</div>
                <div className="disc-spoke-desc">Meet WO timeframes strictly.</div>
              </div>
              <div className="disc-spoke" style={{ top: '50%', right: '2%', transform: 'translateY(-50%)' }}>
                <div className="disc-spoke-icon">💰</div>
                <div className="disc-spoke-title">Pricing</div>
                <div className="disc-spoke-desc">Detailed cost breakdown in quotes.</div>
              </div>
              <div className="disc-spoke" style={{ bottom: '5%', right: '2%' }}>
                <div className="disc-spoke-icon">⛑️</div>
                <div className="disc-spoke-title">Safety</div>
                <div className="disc-spoke-desc">On-site safety checks required.</div>
              </div>
              <div className="disc-spoke" style={{ bottom: '5%', left: '25%', transform: 'translateX(-50%)' }}>
                <div className="disc-spoke-icon">📋</div>
                <div className="disc-spoke-title">Compliance</div>
                <div className="disc-spoke-desc">Meet requirements before starting.</div>
              </div>
              <div className="disc-spoke" style={{ top: '50%', left: '2%', transform: 'translateY(-50%)' }}>
                <div className="disc-spoke-icon">⭐</div>
                <div className="disc-spoke-title">Quality</div>
                <div className="disc-spoke-desc">Before/After photos & sign-off.</div>
              </div>
            </div>
          </div>

          {/* Mobile View */}
          <div className="disc-spokes-mobile">
            {[
              { icon: '🤝', title: 'Communication', desc: 'Provide an update when leaving the site through one of our communication channels.' },
              { icon: '⚡', title: 'Responsiveness', desc: 'Meet the attendance and resolution timeframes in the work order.' },
              { icon: '💰', title: 'Pricing Confidence', desc: 'Include a detailed cost breakdown in quotes and invoices.' },
              { icon: '⛑️', title: 'Safety Control', desc: 'Complete an on-site safety check before starting work.' },
              { icon: '📋', title: 'Compliance', desc: 'Meet all compliance requirements listed in the work order before starting.' },
              { icon: '⭐', title: '5 Star Quality', desc: 'Submit before-and-after photos and get site sign-off for all works.' },
            ].map(item => (
              <div key={item.title} className="disc-spoke-mobile-row">
                <div className="disc-spoke-icon" style={{ flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div className="disc-spoke-title" style={{ fontSize: '1rem' }}>{item.title}</div>
                  <div className="disc-spoke-desc" style={{ fontSize: '0.85rem' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#334155', marginBottom: '20px' }}>Completed By</h2>
            <div className="disc-grid">
              <div>
                <label className="disc-label">First Name<span style={{ color: '#ef4444' }}>*</span></label>
                <input 
                  type="text" 
                  className="disc-input" 
                  value={disclaimerData.firstName}
                  onChange={(e) => updateField("firstName", e.target.value)}
                />
              </div>
              <div>
                <label className="disc-label">Last Name<span style={{ color: '#ef4444' }}>*</span></label>
                <input 
                  type="text" 
                  className="disc-input" 
                  value={disclaimerData.lastName}
                  onChange={(e) => updateField("lastName", e.target.value)}
                />
              </div>
            </div>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', marginTop: '20px' }}>
              <input 
                type="checkbox" 
                checked={disclaimerData.agreed}
                onChange={(e) => updateField("agreed", e.target.checked)}
                style={{ width: '20px', height: '20px', marginTop: '2px', accentColor: '#1e3a8a', flexShrink: 0 }} 
              />
              <span style={{ fontSize: '0.9rem', color: '#475569', lineHeight: '1.5' }}>
                By submitting this form, I certify that the information provided is true and complete. <span style={{ color: '#ef4444' }}>*</span>
              </span>
            </label>
          </div>

          {/* Progress Bar */}
          <div style={{ marginTop: '40px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '10px' }}>
              <span>Final Submission</span>
              <span>100%</span>
            </div>
            <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '100%', background: '#1e3a8a', transition: 'width 0.4s ease' }} />
            </div>
          </div>

          <div className="nav-buttons">
            <button onClick={onBack} className="disc-btn btn-back">Previous</button>
            <button onClick={onNext} className="disc-btn btn-submit">Submit Registration</button>
          </div>
        </div>
      </div>
    </div>
  );
}