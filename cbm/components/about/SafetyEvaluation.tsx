"use client";
import Image from "next/image";
import { useForm } from "./FormContext"; // Assuming this is your context hook

interface SafetyEvaluationProps {
  onBack: () => void;
  onNext: () => void;
}

const QUESTIONS = [
  "WHS Management System",
  "Safety documents such as a JSA, Hazard Prompt, or SWMS",
  "Incident Reporting / Workcover Notification",
  "Inspecting, assessing, and maintaining of tools, plant, & equipment",
  "Safe storing and handling of hazardous substances",
  "Staff supervision",
  "Manual handling procedures",
  "Wearing of Personal Protective Equipment (PPE)",
  "High risk work permits",
  "First aid kit onsite / in vehicle",
  "Test and tag for electrical equipment",
  "Have you ever been convicted of a WHS offence?",
];

export default function SafetyEvaluation({ onBack, onNext }: SafetyEvaluationProps) {
  const { form, set } = useForm();

  // Initialize or get current values from global context
  const evaluationData = form.safetyEvaluation || {};

  const handleRadioChange = (questionIndex: number, value: string) => {
    const updatedEvaluation = {
      ...evaluationData,
      [`q_${questionIndex}`]: value
    };
    set("safetyEvaluation", updatedEvaluation);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: '#f1f5f9', zIndex: 10000, overflowY: 'auto',
      padding: '20px 10px', fontFamily: "'Inter', system-ui, sans-serif"
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="se-card">
          <style>{`
            .se-card {
              background: #ffffff; borderRadius: 8px; padding: 50px;
              box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
            }
            .se-question {
              padding: 20px 0;
              border-bottom: 1px solid #f1f5f9;
            }
            .se-question:last-of-type { border-bottom: none; }
            
            .se-question-label {
              font-size: 1rem;
              font-weight: 500;
              color: #1e293b;
              margin-bottom: 12px;
              display: block;
              line-height: 1.5;
            }
            .se-radio-group {
              display: flex;
              gap: 24px;
            }
            .se-radio-row {
              display: flex;
              align-items: center;
              gap: 8px;
              cursor: pointer;
              padding: 8px 12px;
              border-radius: 6px;
              transition: background 0.2s;
              border: 1px solid transparent;
            }
            .se-radio-row:hover { background: #f8fafc; border-color: #e2e8f0; }
            
            .se-radio-row input[type="radio"] {
              width: 20px; height: 20px; accent-color: #1e3a8a; cursor: pointer;
            }
            .se-btn-container {
              display: flex; justify-content: space-between; gap: 16px; margin-top: 40px;
            }
            .se-btn {
              height: 56px; padding: 0 40px; border-radius: 4px;
              font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.2s;
            }
            .btn-prev {
              background: transparent; color: #1e3a8a; border: 2px solid #1e3a8a;
            }
            .btn-next {
              background: #1e3a8a; color: #fff; border: none;
            }
            .btn-next:hover { background: #1e3e9a; transform: translateY(-1px); }

            @media (max-width: 640px) {
              .se-card { padding: 30px 15px !important; }
              .se-radio-group { gap: 10px; justify-content: space-between; }
              .se-radio-row { flex: 1; justify-content: center; background: #f8fafc; border: 1px solid #e2e8f0; }
              .se-btn-container { flex-direction: column-reverse; }
              .se-btn { width: 100%; }
            }
          `}</style>

          {/* Logo */}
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

          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1e3a8a', marginBottom: '8px' }}>
            Safety Evaluation
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: '32px' }}>
            Please indicate yes or no to the following.
          </p>

          {QUESTIONS.map((q, i) => (
            <div key={i} className="se-question">
              <span className="se-question-label">
                {q}<span style={{ color: '#ef4444' }}>*</span>
              </span>
              <div className="se-radio-group">
                <label className="se-radio-row">
                  <input 
                    type="radio" 
                    name={`q_${i}`} 
                    value="yes" 
                    checked={evaluationData[`q_${i}`] === "yes"}
                    onChange={() => handleRadioChange(i, "yes")}
                  />
                  <span>Yes</span>
                </label>
                <label className="se-radio-row">
                  <input 
                    type="radio" 
                    name={`q_${i}`} 
                    value="no" 
                    checked={evaluationData[`q_${i}`] === "no"}
                    onChange={() => handleRadioChange(i, "no")}
                  />
                  <span>No</span>
                </label>
              </div>
            </div>
          ))}

          {/* Progress Bar */}
          <div style={{ marginBottom: '40px', marginTop: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', color: '#1e3a8a', marginBottom: '10px' }}>
              <span>Readiness</span>
              <span>87%</span>
            </div>
            <div style={{ height: '10px', background: '#e2e8f0', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '87%', background: '#1e3a8a', transition: 'width 0.4s ease' }} />
            </div>
          </div>

          {/* Buttons */}
          <div className="se-btn-container">
            <button onClick={onBack} className="se-btn btn-prev">Previous</button>
            <button onClick={onNext} className="se-btn btn-next">Next Step</button>
          </div>
        </div>
      </div>
    </div>
  );
}