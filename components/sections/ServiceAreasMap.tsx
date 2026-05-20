import React from "react";
import { MapPin, Phone, CheckCircle, Shield } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ServiceAreasMap() {
  const valleyCities = [
    { name: "Tempe", zip: "85281, 85282, 85283, 85284", highlight: "Home Base" },
    { name: "Chandler", zip: "85224, 85225, 85226, 85248", highlight: "10 Min Away" },
    { name: "Mesa", zip: "85201, 85202, 85203, 85204", highlight: "Fast Dispatch" },
    { name: "Gilbert", zip: "85233, 85234, 85295, 85296", highlight: "Priority Service" },
    { name: "Scottsdale", zip: "85251, 85257, 85258, 85260", highlight: "Same-Day Dispatch" },
    { name: "Phoenix", zip: "85008, 85040, 85044, 85048", highlight: "Valley Wide" },
    { name: "Ahwatukee", zip: "85044, 85048", highlight: "Immediate Support" }
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/50" id="service-areas">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column: Visual Cities Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {valleyCities.map((city, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/60 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 space-y-3 relative group"
              >
                <div className="absolute top-4 right-4 bg-accent/15 border border-accent/25 text-accent text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">
                  {city.highlight}
                </div>

                <div className="flex items-center gap-2 text-primary">
                  <MapPin className="w-5 h-5 text-secondary animate-pulse" />
                  <h3 className="font-bold text-slate-900 text-base font-heading">
                    {city.name}, AZ
                  </h3>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">ZIP Codes Covered:</span>
                  <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                    {city.zip}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-650 font-bold">
                  <span>Same-Day Diagnostic</span>
                  <span className="text-emerald-600">Active ✓</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Copywriting & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1 bg-secondary/10 border border-secondary/15 text-secondary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5" />
              <span>Phoenix East Valley Coverage</span>
            </span>

            <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
              Proudly Serving Tempe & The East Valley
            </h2>

            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Based in **Tempe, Arizona** near S Kyrene Rd, our strategic highway access allows our fleet of stocked service trucks to reach Chandler, Mesa, Gilbert, Scottsdale, Phoenix, and Ahwatukee in under 30 minutes. We treat every community like our own neighborhood, charging flat local rates with no extra travel fees.
            </p>

            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">**Local Fleet Tracking**: GPS dispatched vehicles to send the closest technician to you.</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs md:text-sm text-slate-700">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">**Equipped to Resolve**: Trucks carry components to solve 90% of failures on first visit.</span>
              </li>
            </ul>

            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-4">
              <a
                href="tel:6025369593"
                className="inline-flex items-center justify-center gap-2 bg-cta-gradient text-white font-black py-3.5 px-6 rounded-lg shadow-md hover:opacity-95 transition-all text-sm uppercase tracking-widest font-heading"
              >
                <Phone className="w-4.5 h-4.5 animate-pulse" />
                <span>Call (602) 536-9593</span>
              </a>
              <Button href="#booking" variant="outline" className="py-3.5">
                Book My Dispatch
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
