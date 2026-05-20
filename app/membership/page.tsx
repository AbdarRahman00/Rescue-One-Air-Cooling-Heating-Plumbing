import React from "react";
import MembershipSection from "@/components/sections/MembershipSection";
import FAQSection from "@/components/sections/FAQSection";
import { ShieldCheck } from "lucide-react";

export default function MembershipPage() {
  const membershipFaqs = [
    {
      question: "What is included in the two annual precision tune-ups?",
      answer: "In the spring, we perform a 25-point cooling check-up, washing the outdoor coils, clearing drain lines, testing capacitors, and verifying refrigerant charge. In the fall, we run a safety-focused heating audit, testing burners, flame sensors, and run carbon monoxide checks on the heat exchanger."
    },
    {
      question: "How do I book my scheduled cleanings?",
      answer: "We track your membership anniversaries and contact you automatically via text or phone in spring and fall to book your visits at a convenient time. You never have to worry about missing a service date."
    },
    {
      question: "Can I cancel my membership at any time?",
      answer: "Yes! The Rescue Club membership features flexible monthly agreements, and you are welcome to modify or cancel your plan at any time with no pre-payment penalties or hidden exit charges."
    }
  ];

  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Join The Rescue Club</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            VIP Maintenance Club
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Protect your expensive air conditioner and heating systems, lower utility bills, and enjoy priority same-day scheduling for only $19/month.
          </p>
        </div>
      </div>

      {/* Main membership details card */}
      <MembershipSection />

      {/* Membership specific FAQs */}
      <FAQSection
        customFaqs={membershipFaqs}
        title="Membership Questions Answered"
        subtitle="Learn more about how our scheduled cleanings protect your manufacturer warranties and keep your system operating cleanly."
      />
    </div>
  );
}
