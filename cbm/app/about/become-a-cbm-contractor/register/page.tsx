"use client";
import { useState } from "react";
import { FormProvider } from "@/components/about/FormContext";
import ContractorForm from "@/components/about/ContractorForm";
import ServiceDetails from "@/components/about/ServiceDetails";
import PricingDetails from "@/components/about/PricingDetails";
import BankingDetails from "@/components/about/BankingDetails";
import InsuranceDetails from "@/components/about/InsuranceDetails";
import TradeLicences from "@/components/about/TradeLicences";
import SafetyEvaluation from "@/components/about/SafetyEvaluation";
import Disclaimer from "@/components/about/Disclaimer";
import FormSuccess from "@/components/about/FormSuccess";

export default function RegisterPage() {
  const [step, setStep] = useState(1);

  return (
    <FormProvider>
      <main className="min-h-screen bg-[#f1f5f9] py-10 px-4">
        <div className="max-w-[850px] mx-auto">
          {step === 1 && <ContractorForm onNext={() => setStep(2)} />}
          {step === 2 && <ServiceDetails onBack={() => setStep(1)} onNext={() => setStep(3)} />}
          {step === 3 && <PricingDetails onBack={() => setStep(2)} onNext={() => setStep(4)} />}
          {step === 4 && <BankingDetails onBack={() => setStep(3)} onNext={() => setStep(5)} />}
          {step === 5 && <InsuranceDetails onBack={() => setStep(4)} onNext={() => setStep(6)} />}
          {step === 6 && <TradeLicences onBack={() => setStep(5)} onNext={() => setStep(7)} />}
          {step === 7 && <SafetyEvaluation onBack={() => setStep(6)} onNext={() => setStep(8)} />}
          {step === 8 && <Disclaimer onBack={() => setStep(7)} onNext={() => setStep(9)} />}
          {step === 9 && <FormSuccess />}
        </div>
      </main>
    </FormProvider>
  );
}