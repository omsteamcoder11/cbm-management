"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export const defaultForm = {
  // Step 1 - Contractor
  businessName: "", businessStructure: "", companyCountry: "",
  gstVatRegistered: "", numberOfEmployees: "",
  primaryFirstName: "", primaryLastName: "", primaryEmail: "",
  primaryPhone: "", primaryDialCode: "+61",
  primaryContactDifferent: false,
  accountsFirstName: "", accountsLastName: "", accountsEmail: "",
  accountsPhone: "", accountsDialCode: "+61",
  websiteUrl: "", streetAddress: "", city: "", stateRegion: "", postZipCode: "",
  // Step 2 - Service
  services: [] as string[], otherService: "", afterHours: "",
  serviceCountries: [] as string[], serviceTowns: "", servicePostCodes: "",
  // Step 3 - Pricing
  normalRate: "", maintenanceRate: "", afterHoursRate: "", holidayRate: "",
  dollarPerKm: "", otherPricingDetails: "", rateCardFile: "",
  // Step 4 - Banking
  bankName: "", accountName: "", bsbNumber: "", auAccountNumber: "",
  // Step 5 - Insurance
  publicLiabilityExpiry: "", publicLiabilityAmount: "", plAttachment: "",
  workersCompExpiry: "", wcAttachment: "",
  addAccidentSickness: false, addProfessionalIndemnity: false,
  // Step 6 - Trade Licences
  tradeLicences: [{}, {}, {}, {}, {}] as any[],
  // Step 7 - Safety
  safetyEvaluation: {} as Record<string, string>,
  // Step 8 - Disclaimer
  disclaimer: { firstName: "", lastName: "", agreed: false } as any,
};

type FormType = typeof defaultForm;
type FormContextType = { form: FormType; set: (key: string, value: any) => void; };

const FormContext = createContext<FormContextType | null>(null);

export function FormProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState<FormType>(defaultForm);
  const set = (key: string, value: any) =>
    setForm(prev => ({ ...prev, [key]: value }));
  return <FormContext.Provider value={{ form, set }}>{children}</FormContext.Provider>;
}

export function useForm() {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error("useForm must be used within FormProvider");
  return ctx;
}