import React from "react";
import { PiggyBank, Sparkles, CreditCard, ShieldCheck, Flame, Star } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FinancingSection() {
  const plans = [
    {
      title: "$0 Down Option",
      price: "No Initial Payment",
      description: "Get your new AC, water heater, or sewer main installed today with absolute $0 down payment required at signing.",
      points: ["Available for all major replacements", "No application fees", "Flexible qualification rules"]
    },
    {
      title: "Low Monthly Payments",
      price: "From $89/Month",
      description: "Spread your system replacement cost over convenient monthly payments that fit comfortably within your household budget.",
      points: ["Competitive interest rates", "Term structures up to 120 months", "Allows system upgrades easily"]
    },
    {
      title: "0% APR Deferred Plans",
      price: "12 Months Interest-Free",
      description: "Pay zero interest if your full replacement amount is resolved within the promotional deferred period.",
      points: ["12-month promotional periods", "Great for insurance bypasses", "No pre-payment penalties"]
    }
  ];

  return (
    <section className="py-20 bg-white" id="financing">
      <div className="container-custom space-y-12 text-left">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1 bg-accent/15 border border-accent/20 text-primary-light font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">
            <PiggyBank className="w-3.5 h-3.5 text-secondary" />
            <span>Smart Financial Solutions</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
            Flexible HVAC & Plumbing Financing Plans
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            An emergency AC replacement or sewer failure shouldn't drain your family savings. We partner with premium lenders to offer competitive, fast-approving financing options.
          </p>
        </div>

        {/* Dynamic Plans Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:shadow-xl hover:bg-white hover:border-slate-350 transition-all duration-300 relative group"
            >
              {idx === 1 && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-secondary text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="space-y-4">
                <h3 className="text-lg font-black font-heading text-slate-900">
                  {plan.title}
                </h3>
                <div className="text-2xl md:text-3xl font-black text-secondary font-heading">
                  {plan.price}
                </div>
                <p className="text-slate-550 text-xs md:text-sm leading-relaxed">
                  {plan.description}
                </p>

                <ul className="space-y-2 pt-4 border-t border-slate-200/50">
                  {plan.points.map((point, pidx) => (
                    <li key={pidx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/50">
                <Button href="/contact" variant={idx === 1 ? "cta" : "outline"} className="w-full text-center uppercase tracking-wider text-xs">
                  Apply Online Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-primary text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
          <div className="space-y-2">
            <h4 className="text-lg md:text-xl font-bold font-heading">
              Quick 5-Minute Online Approvals
            </h4>
            <p className="text-slate-400 text-xs md:text-sm max-w-xl">
              Get immediate financing approval without impacting your credit score. Have our estimators quote your new system with exact monthly payments.
            </p>
          </div>
          <a
            href="tel:6025369593"
            className="inline-flex items-center justify-center gap-2 bg-cta-gradient text-white font-black py-3 px-6 rounded-lg shadow-md hover:opacity-95 transition-all text-sm shrink-0 uppercase tracking-widest font-heading"
          >
            <CreditCard className="w-4.5 h-4.5" />
            <span>Apply Now</span>
          </a>
        </div>

      </div>
    </section>
  );
}
