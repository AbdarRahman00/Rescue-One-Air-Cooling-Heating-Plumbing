import React from "react";
import { ShieldCheck, HeartHandshake, Star, Flame, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AboutPage() {
  return (
    <div className="bg-white py-12 text-left">
      
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Honest & Reliable</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            About Rescue One Air
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            Learn more about Tempe's premier licensed contractor. Dedicated to keeping Phoenix Valley families comfortable with premium air conditioning, heating, and plumbing.
          </p>
        </div>
      </div>

      {/* Main Content Details */}
      <div className="container-custom py-16 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900 leading-tight">
              Our Local Tempe Story & Philosophy
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Founded on the values of honest communication, certified technical expertise, and community dedication, Rescue One Air began with a simple mission: to provide Arizona homeowners with a contractor they could trust under any circumstances. In our extreme desert climate, cooling isn't just about luxury; it is a fundamental safety necessity.
            </p>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Our team operates with a "Safety & Satisfaction First" rule. Every HVAC specialist and plumber we hire is fully background-checked, drug-tested, and certified. We invest heavily in advanced diagnostic instrumentation, allowing us to find leaks, isolate electrical failures, and balance complex air flows where others guess.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-6 md:p-8 rounded-xl space-y-6">
            <h3 className="font-bold text-slate-900 text-lg font-heading">
              Our ROC Standards
            </h3>
            
            <div className="space-y-4 text-xs md:text-sm">
              <div className="flex gap-3">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-slate-650">**Arizona ROC Licensed #318260**: Fully registered with the Arizona Registrar of Contractors.</span>
              </div>
              <div className="flex gap-3">
                <HeartHandshake className="w-5 h-5 text-secondary shrink-0" />
                <span className="text-slate-650">**Premium Liability Protection**: Complete bonding and multi-million dollar coverage to protect your property.</span>
              </div>
              <div className="flex gap-3">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500/10 shrink-0" />
                <span className="text-slate-650">**4.9 Stars Rating**: Backed by hundreds of positive Google reviews from your local neighbors.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Mission pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
              <Flame className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-heading">Beat The Heat</h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              We specialize in desert-tough air conditioning. We size systems using scientific load calculations so they cool effectively in 115°F+ weather.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <MapPin className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-heading">Local Availability</h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              Based in Tempe, Arizona, our fleet covers the entire East Valley with prompt dispatch times and standard local rates.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <ShieldCheck className="w-5.5 h-5.5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base font-heading">Straightforward Values</h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              We never utilize hidden dispatch fees, pushy salesman tactics, or ad-hoc markups. You receive written proposals before work begins.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
