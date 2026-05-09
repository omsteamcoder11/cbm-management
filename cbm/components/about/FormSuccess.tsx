"use client";
import { useEffect } from "react";
import { useForm } from "./FormContext";
import Image from "next/image";

const SAFETY_QUESTIONS = [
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

export default function FormSuccess() {
  const { form } = useForm();

  useEffect(() => {
    const f = form;
    const licencesSummary = (f.tradeLicences || [])
      .filter((l: any) => l && (l.licenceNumber || l.selectedTypes?.length))
      .map((l: any, i: number) =>
        `  Licence ${i + 1}: ${(l.selectedTypes || []).join(", ")} | ${l.contractorName || ""} | #${l.licenceNumber || ""} | Exp: ${l.expiryDate || ""}`
      ).join("\n") || "None";

    const safetyAnswers = SAFETY_QUESTIONS.map((q, i) =>
      `  ${q}: ${(f.safetyEvaluation?.[`q_${i}`] || "—").toUpperCase()}`
    ).join("\n");

    const text =
`*🏢 NEW CONTRACTOR REGISTRATION — CBM Facilities Group*

━━━━━━━━━━━━━━━━━━━━
*STEP 1 — BUSINESS & CONTACT*
━━━━━━━━━━━━━━━━━━━━
*Business Name:* ${f.businessName}
*Structure:* ${f.businessStructure}
*Country:* ${f.companyCountry}
*GST/VAT Registered:* ${f.gstVatRegistered}
*No. of Employees:* ${f.numberOfEmployees || "—"}
*Website:* ${f.websiteUrl || "—"}
*Address:* ${f.streetAddress}, ${f.city}, ${f.stateRegion} ${f.postZipCode}

*Primary Contact:* ${f.primaryFirstName} ${f.primaryLastName}
*Email:* ${f.primaryEmail}
*Phone:* ${f.primaryDialCode} ${f.primaryPhone}
${f.primaryContactDifferent ? `
*Accounts Contact:* ${f.accountsFirstName} ${f.accountsLastName}
*Accounts Email:* ${f.accountsEmail}
*Accounts Phone:* ${f.accountsDialCode} ${f.accountsPhone}` : ""}

━━━━━━━━━━━━━━━━━━━━
*STEP 2 — SERVICES*
━━━━━━━━━━━━━━━━━━━━
*Services:* ${(f.services as string[]).join(", ") || "—"}
*Other Service:* ${f.otherService || "—"}
*After Hours:* ${f.afterHours}
*Service Countries:* ${(f.serviceCountries as string[]).join(", ")}
*Service Towns:* ${f.serviceTowns}
*Service Post Codes:* ${f.servicePostCodes}

━━━━━━━━━━━━━━━━━━━━
*STEP 3 — PRICING (excl. GST)*
━━━━━━━━━━━━━━━━━━━━
*Normal Hourly Rate:* $${f.normalRate}
*Routine Maintenance Rate:* $${f.maintenanceRate}
*After Hours Rate:* $${f.afterHoursRate}
*Public Holiday Rate:* $${f.holidayRate}
*$/km (outside area):* $${f.dollarPerKm}
*Other Pricing:* ${f.otherPricingDetails || "—"}
*Rate Card File:* ${f.rateCardFile || "Not uploaded"}

━━━━━━━━━━━━━━━━━━━━
*STEP 4 — BANKING*
━━━━━━━━━━━━━━━━━━━━
*Bank Name:* ${f.bankName || "—"}
*Account Name:* ${f.accountName || "—"}
*BSB:* ${f.bsbNumber || "—"}
*Account Number:* ${f.auAccountNumber || "—"}

━━━━━━━━━━━━━━━━━━━━
*STEP 5 — INSURANCE*
━━━━━━━━━━━━━━━━━━━━
*Public Liability Expiry:* ${f.publicLiabilityExpiry || "—"}
*Public Liability Amount:* $${f.publicLiabilityAmount || "—"}
*PL Attachment:* ${f.plAttachment || "Not uploaded"}
*Workers Comp Expiry:* ${f.workersCompExpiry || "—"}
*WC Attachment:* ${f.wcAttachment || "Not uploaded"}
*Individual Accident & Sickness:* ${f.addAccidentSickness ? "Yes" : "No"}
*Professional Indemnity:* ${f.addProfessionalIndemnity ? "Yes" : "No"}

━━━━━━━━━━━━━━━━━━━━
*STEP 6 — TRADE LICENCES*
━━━━━━━━━━━━━━━━━━━━
${licencesSummary}

━━━━━━━━━━━━━━━━━━━━
*STEP 7 — SAFETY EVALUATION*
━━━━━━━━━━━━━━━━━━━━
${safetyAnswers}

━━━━━━━━━━━━━━━━━━━━
*STEP 8 — DISCLAIMER*
━━━━━━━━━━━━━━━━━━━━
*Completed By:* ${f.disclaimer?.firstName} ${f.disclaimer?.lastName}
*Agreed to Terms:* ${f.disclaimer?.agreed ? "✅ Yes" : "❌ No"}`;

    const url = `https://wa.me/9962057008?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }, []);

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "#f1f5f9", zIndex: 10000, display: "flex",
      alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif",
      padding: "20px",
    }}>
      <div style={{
        background: "#fff", borderRadius: "12px", padding: "60px 40px",
        maxWidth: "500px", width: "100%", textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      }}>
        <Image src="/logos/cbm2.webp" alt="CBM" width={250} height={70} priority
          style={{ objectFit: "contain", maxWidth: "100%", marginBottom: "32px" }} />
        <div style={{ fontSize: "64px", marginBottom: "16px" }}>✅</div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#1e3a8a", marginBottom: "12px" }}>
          Registration Submitted!
        </h1>
        <p style={{ color: "#64748b", fontSize: "1rem", lineHeight: 1.6, marginBottom: "24px" }}>
          Thank you for registering with CBM Facilities Group. Your details have been sent and our team will be in touch shortly.
        </p>
        <div style={{
          background: "#f0fdf4", border: "1px solid #86efac",
          borderRadius: "8px", padding: "14px 20px",
          color: "#15803d", fontSize: "0.9rem", fontWeight: 600,
        }}>
          📱 Your details have been sent via WhatsApp
        </div>
      </div>
    </div>
  );
}