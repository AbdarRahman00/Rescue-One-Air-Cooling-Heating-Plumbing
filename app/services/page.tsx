import React from "react";
import ServiceCardsGrid from "@/components/sections/ServiceCardsGrid";
import FAQSection from "@/components/sections/FAQSection";
import { Wrench } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <Wrench className="w-3.5 h-3.5" />
            <span>24/7 HVAC & Plumbing Support</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            Our Heating, Cooling & Plumbing Services
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Choose from our 24 content-rich, professional service lines. We cover the entire Phoenix Valley with prompt same-day priority dispatch and written upfront quotes.
          </p>
        </div>
      </div>

      {/* Reusable tabbed service search catalog */}
      <ServiceCardsGrid />

      {/* General Business FAQs */}
      <FAQSection />
    </div>
  );
}
