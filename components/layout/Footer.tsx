import React from "react";
import Link from "next/link";
import { Phone, MapPin, Star, ShieldCheck, Flame, Calendar, Clock, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const coolingLinks = [
    { name: "AC Repair", href: "/services/ac-repair" },
    { name: "AC Installation", href: "/services/ac-installation" },
    { name: "AC Replacement", href: "/services/ac-replacement" },
    { name: "AC Maintenance", href: "/services/ac-maintenance" },
    { name: "Emergency AC Repair", href: "/services/emergency-ac-repair" },
    { name: "Ductless Mini Splits", href: "/services/ductless-mini-splits" },
  ];

  const heatingIaqLinks = [
    { name: "Furnace Repair", href: "/services/furnace-repair" },
    { name: "Furnace Installation", href: "/services/furnace-installation" },
    { name: "Heating Maintenance", href: "/services/heating-maintenance" },
    { name: "Heat Pumps", href: "/services/heat-pumps" },
    { name: "Air Duct Cleaning", href: "/services/air-duct-cleaning" },
    { name: "IAQ Solutions", href: "/services/indoor-air-quality" },
  ];

  const plumbingLinks = [
    { name: "Drain Cleaning", href: "/services/drain-cleaning" },
    { name: "Sewer Line Services", href: "/services/sewer-line-services" },
    { name: "Water Heater Repair", href: "/services/water-heater-repair" },
    { name: "Water Heater Installation", href: "/services/water-heater-installation" },
    { name: "Leak Detection", href: "/services/leak-detection" },
    { name: "Repiping Services", href: "/services/repiping" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Financing Plans", href: "/financing" },
    { name: "Membership Club", href: "/membership" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Customer Reviews", href: "/reviews" },
    { name: "Our Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
  ];

  const cities = ["Tempe", "Chandler", "Mesa", "Gilbert", "Scottsdale", "Phoenix", "Ahwatukee"];

  return (
    <footer className="bg-primary text-slate-300 border-t border-slate-800 pt-16 pb-24 md:pb-8 text-left">
      <div className="container-custom space-y-12">
        
        {/* Footer Top Lead Converter Banner */}
        <div className="bg-gradient-to-br from-primary-light to-primary border border-slate-700/50 rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-accent/15 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Need Emergency Help?</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-white font-heading tracking-tight leading-tight">
              We offer 24/7 Priority Emergency dispatch for HVAC & Plumbing!
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
              Don't suffer in a hot home or deal with flooding water. Our Tempe-based service technicians and plumbers are on standby to restore comfort today.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row gap-3 justify-end w-full">
            <a
              href="tel:6025369593"
              className="inline-flex items-center justify-center gap-2 bg-cta-gradient text-white font-black py-3 px-6 rounded-lg shadow-md transition-all active:scale-95 text-base w-full sm:w-auto"
            >
              <Phone className="w-5 h-5 animate-pulse" />
              <span>Call (602) 536-9593</span>
            </a>
            <Button href="/contact" variant="outline" className="text-slate-300 border-slate-700 hover:bg-slate-800 py-3 w-full sm:w-auto">
              Book Online
            </Button>
          </div>
        </div>

        {/* Footer Main Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-cta-gradient flex items-center justify-center text-white shadow-md shadow-accent/20">
                <Flame className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black text-white tracking-tight leading-none font-heading">
                  RESCUE ONE AIR
                </span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest mt-1 uppercase leading-none">
                  Cooling, Heating & Plumbing
                </span>
              </div>
            </div>

            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
              Rescue One Air is Tempe's trusted choice for fast, honest, and professional air conditioning, heating, and plumbing services. Our family-oriented team is dedicated to keeping your home perfectly comfortable all year.
            </p>

            {/* Ratings Highlights */}
            <div className="bg-primary-light/50 border border-slate-800/80 rounded-xl p-4 flex items-center gap-4">
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-1 text-amber-400 fill-amber-400">
                  <Star className="w-4 h-4" />
                  <Star className="w-4 h-4" />
                  <Star className="w-4 h-4" />
                  <Star className="w-4 h-4" />
                  <Star className="w-4 h-4" />
                </div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                  4.9 Rated on Google Reviews
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/rescueoneair/?utm_source=chatgpt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-secondary hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                aria-label="Rescue One Air Facebook"
              >
                <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Cooling */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Cooling
            </h4>
            <ul className="space-y-2">
              {coolingLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs md:text-sm hover:text-accent transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Heating & IAQ */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Heating & IAQ
            </h4>
            <ul className="space-y-2">
              {heatingIaqLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs md:text-sm hover:text-accent transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Plumbing */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Plumbing
            </h4>
            <ul className="space-y-2">
              {plumbingLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs md:text-sm hover:text-accent transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Portal Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-black text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Explore
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-xs md:text-sm hover:text-accent transition-colors font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Contact Specs Line */}
        <div className="border-y border-slate-800/80 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs md:text-sm">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
              <Phone className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Call Dispatch</span>
              <span className="font-bold text-slate-200 mt-0.5">(602) 536-9593</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
              <MapPin className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Physical Address</span>
              <span className="font-bold text-slate-200 mt-0.5">7910 S Kyrene Rd #101, Tempe, AZ 85284</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
              <Clock className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Hours of Operation</span>
              <span className="font-bold text-slate-200 mt-0.5">Open 24/7 For Emergency Calls</span>
            </div>
          </div>

        </div>

        {/* Service Areas Cities Served Grid */}
        <div className="space-y-3">
          <div className="text-xs font-black text-white uppercase tracking-widest text-left">
            Cities We Proudly Serve in the Phoenix East Valley:
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            {cities.map((city) => (
              <span
                key={city}
                className="bg-slate-800/60 border border-slate-800 px-3 py-1 rounded-full text-slate-400"
              >
                {city}, AZ
              </span>
            ))}
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Rescue One Air Cooling, Heating & Plumbing. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Licensed, Bonded & Insured ROC #318260</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              100% Satisfaction Guarantee
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
