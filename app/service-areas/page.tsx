import React from "react";
import ServiceAreasMap from "@/components/sections/ServiceAreasMap";
import { MapPin, Phone, ShieldCheck } from "lucide-react";

export default function ServiceAreasPage() {
  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5" />
            <span>Serving The Phoenix East Valley</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            Our Service Areas
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Based in Tempe, AZ, our GPS-dispatched service trucks provide prompt heating, cooling, and plumbing support to households across the entire East Valley.
          </p>
        </div>
      </div>

      {/* Main service areas section */}
      <ServiceAreasMap />

      {/* Detailed Coverage citation block */}
      <div className="container-custom pb-20 space-y-6">
        <h2 className="text-2xl font-black font-heading text-slate-900 leading-tight">
          Same-Day Priority Dispatch Without Travel Fee Surcharges
        </h2>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
          Some contractors charge expensive "out-of-area" dispatch rates when driving outside their primary office city. At Rescue One Air, we believe in straightforward, honest flat local pricing. Whether you live in Tempe, Mesa, Chandler, Gilbert, Scottsdale, Phoenix, or Ahwatukee, you receive the same straightforward diagnostic rates and same-day priority booking support.
        </p>
      </div>
    </div>
  );
}
