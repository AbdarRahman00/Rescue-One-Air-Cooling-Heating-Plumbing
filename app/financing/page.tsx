import React from "react";
import FinancingSection from "@/components/sections/FinancingSection";
import FAQSection from "@/components/sections/FAQSection";
import { Clock } from "lucide-react";

export default function FinancingPage() {
  const financingFaqs = [
    {
      question: "How fast can I get approved for financing?",
      answer: "Online approval is extremely fast, usually taking less than 5 minutes. You can apply directly from your mobile phone or with one of our estimators in your home."
    },
    {
      question: "Will applying impact my credit score?",
      answer: "Our initial pre-qualification process uses a soft credit check, which will not impact your credit score. If you choose to accept a plan, a standard credit review may occur."
    },
    {
      question: "Can I pay off my financing balance early?",
      answer: "Yes, absolutely! All of our HVAC and plumbing financing options feature zero pre-payment penalties, allowing you to pay off your balance early and save on interest costs."
    }
  ];

  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            <span>Deferred Interest Available</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            HVAC & Plumbing Financing
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Upgrade your home comfort without draining your bank account. Explore our flexible, fast-approving monthly financing plans.
          </p>
        </div>
      </div>

      {/* Main financing details grid */}
      <FinancingSection />

      {/* Dynamic financing FAQs */}
      <FAQSection
        customFaqs={financingFaqs}
        title="Financing Questions Answered"
        subtitle="Have questions about interest rates, approval rules, or pre-payments? Find clear answers below."
      />
    </div>
  );
}
