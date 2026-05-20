import React from "react";
import { ShieldCheck, Calendar, Clock, Percent, Shield, Star } from "lucide-react";
import Button from "@/components/ui/Button";

export default function MembershipSection() {
  const perks = [
    {
      title: "2 Annual Precision Tune-Ups",
      description: "One comprehensive cooling tune-up in spring and one safety-focused heating tune-up in autumn to ensure year-round efficiency.",
      icon: Calendar,
    },
    {
      title: "15% Direct Service Discounts",
      description: "Get 15% off all HVAC and plumbing repairs, parts, and electrical components needed during the year.",
      icon: Percent,
    },
    {
      title: "Priority VIP Scheduling",
      description: "Skip the service queue! During peak summer heat, our maintenance club members receive top-priority scheduling.",
      icon: Clock,
    },
    {
      title: "Extended Repair Warranties",
      description: "Rest easy with double the standard repair warranty period on parts and labor installed by our team.",
      icon: Shield,
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/50" id="membership">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column: Visual Pricing Badge Card */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto">
            <div className="bg-primary text-white rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/15 rounded-full blur-2xl -z-0 pointer-events-none" />
              
              <div className="relative z-10 space-y-6">
                <span className="inline-flex items-center gap-1 bg-accent/20 border border-accent/20 text-accent font-black text-xs uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                  <Star className="w-3 h-3 fill-accent" />
                  <span>VIP Club</span>
                </span>

                <div className="space-y-1">
                  <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight text-white">
                    Rescue Club Membership
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm">
                    Protect your expensive heating & cooling equipment.
                  </p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-slate-850">
                  <span className="text-4xl md:text-5xl font-black text-white font-heading">$19</span>
                  <span className="text-base text-slate-400 font-medium">/ month</span>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>Includes 2 standard tune-ups per year</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>15% off all HVAC & Plumbing repairs</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-slate-300 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>VIP priority queue standby status</span>
                  </li>
                </ul>

                <Button href="/contact" variant="cta" className="w-full py-3.5 uppercase tracking-wider text-xs font-heading">
                  Join The Rescue Club Today
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Perks Grid */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1 bg-secondary/10 border border-secondary/15 text-secondary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Smart System Protection</span>
              </span>
              
              <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
                Complete Preventative System Maintenance
              </h2>
              
              <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                Most expensive HVAC compressor failures and plumbing line blockages can be completely prevented with regular professional maintenance. As a Rescue Club member, we take the stress out of system protection. We keep track of your tune-up dates and schedule your cleanings automatically.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((perk, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-secondary shrink-0">
                    <perk.icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-sm font-heading leading-tight">
                      {perk.title}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {perk.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
