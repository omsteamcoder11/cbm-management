"use client";
import React, { useState } from "react";
import { FormProvider } from "./FormContext";
import ContractorForm from "./ContractorForm";
import ServiceDetails from "./ServiceDetails";
import PricingDetails from "./PricingDetails";
import BankingDetails from "./BankingDetails";
import InsuranceDetails from "./InsuranceDetails";
import TradeLicences from "./TradeLicences";
import SafetyEvaluation from "./SafetyEvaluation";
import Disclaimer from "./Disclaimer";
import FormSuccess from "./FormSuccess";

export default function CBMSection() {
  const [step, setStep] = useState(0);

  const renderStep = () => {
    switch (step) {
      case 1: return <ContractorForm onNext={() => setStep(2)} />;
      case 2: return <ServiceDetails onBack={() => setStep(1)} onNext={() => setStep(3)} />;
      case 3: return <PricingDetails onBack={() => setStep(2)} onNext={() => setStep(4)} />;
      case 4: return <BankingDetails onBack={() => setStep(3)} onNext={() => setStep(5)} />;
      case 5: return <InsuranceDetails onBack={() => setStep(4)} onNext={() => setStep(6)} />;
      case 6: return <TradeLicences onBack={() => setStep(5)} onNext={() => setStep(7)} />;
      case 7: return <SafetyEvaluation onBack={() => setStep(6)} onNext={() => setStep(8)} />;
      case 8: return <Disclaimer onBack={() => setStep(7)} onNext={() => setStep(9)} />;
      case 9: return <FormSuccess />;
      default: return null;
    }
  };

  if (step > 0) {
    return <FormProvider>{renderStep()}</FormProvider>;
  }

  return (
    <FormProvider>
      <style>{`
        .cbm-section {
          display: flex; align-items: stretch;
          background: #f8fafc; min-height: 440px; width: 100%;
        }
        .cbm-img-wrap { flex: 0 0 50%; clip-path: polygon(0 0, 90% 0, 100% 100%, 0 100%); }
        .cbm-img-wrap img { width: 100%; height: 100%; object-fit: cover; }
        .cbm-content { flex: 1; padding: 60px 40px; display: flex; flex-direction: column; justify-content: center; }
        .cbm-heading { font-size: 2.5rem; font-weight: 800; margin-bottom: 20px; }
        .cbm-para { font-size: 1.1rem; margin-bottom: 15px; }
        .cbm-btn {
          padding: 16px 40px; background: #1a3a5c; color: white;
          border-radius: 50px; border: none; cursor: pointer;
          font-weight: 600; width: fit-content;
        }
        @media (max-width: 820px) {
          .cbm-section { flex-direction: column; }
          .cbm-img-wrap { width: 100%; aspect-ratio: 16/9; clip-path: none; }
        }
      `}</style>
      <section className="cbm-section">
        <div className="cbm-img-wrap">
          <img src="/images/cbm/contractor.webp" alt="Contractor" />
        </div>
        <div className="cbm-content">
          <h2 className="cbm-heading">Apply to join the CBM Team</h2>
          <p className="cbm-para">CBM is always interested in talking to potential new contractors.</p>
          <p className="cbm-para">To join our team, simply complete the Contractor Registration form below:</p>
          <button onClick={() => setStep(1)} className="cbm-btn">Apply now</button>
        </div>
      </section>
    </FormProvider>
  );
}