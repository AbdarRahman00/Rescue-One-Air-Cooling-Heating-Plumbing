"use client";

import React, { useState } from "react";
import { Phone, MapPin, Clock, ShieldCheck, Mail, Send, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "AC Repair",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-white" id="contact">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          
          {/* Left Column: Direct Call details */}
          <div className="lg:col-span-5 bg-primary text-white p-8 md:p-10 rounded-2xl flex flex-col justify-between border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl -z-0 pointer-events-none" />
            
            <div className="relative z-10 space-y-8">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 bg-accent/20 border border-accent/20 text-accent font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Available 24/7</span>
                </span>
                <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight">
                  Contact Rescue One Air
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                  Have questions, scheduling requests, or an urgent plumbing or HVAC emergency in Tempe? Reach out to us. We answer calls live, day or night.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6 pt-4 border-t border-slate-850">
                <a
                  href="tel:6025369593"
                  className="flex items-center gap-4 group text-white hover:text-accent transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Emergency Phone</span>
                    <span className="font-heading font-bold text-base md:text-lg mt-1">(602) 536-9593</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Main Office</span>
                    <span className="text-xs md:text-sm font-semibold mt-1 text-slate-200">
                      7910 S Kyrene Rd #101, Tempe, AZ 85284
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">Email Support</span>
                    <span className="text-xs md:text-sm font-semibold mt-1 text-slate-200">
                      support@rescueoneair.com
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Licensing & Trust Badge */}
            <div className="relative z-10 pt-8 border-t border-slate-850 mt-8 flex items-center gap-3 text-slate-400 text-xs">
              <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
              <div className="flex flex-col">
                <span className="font-bold text-white uppercase text-[10px] tracking-widest leading-none">ROC Licensed #318260</span>
                <span className="mt-1">100% Licensed, Bonded, and Insured</span>
              </div>
            </div>

          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/80 p-8 md:p-10 rounded-2xl shadow-sm">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full text-slate-800 bg-white border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary text-sm md:text-base transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(602) 536-9593"
                      className="w-full text-slate-800 bg-white border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary text-sm md:text-base transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane.doe@example.com"
                      className="w-full text-slate-800 bg-white border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary text-sm md:text-base transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Service Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full text-slate-800 bg-white border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary text-sm md:text-base transition-all cursor-pointer"
                    >
                      <option>AC Repair</option>
                      <option>AC Installation & Replacements</option>
                      <option>Heating & Furnace Services</option>
                      <option>Drain Cleaning & Sewers</option>
                      <option>Water Heater Upgrade</option>
                      <option>Slab Leak Detection</option>
                      <option>Plumbing Repairs</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your issue, or list symptoms like 'AC is making a squealing sound'..."
                    className="w-full text-slate-800 bg-white border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary text-sm md:text-base transition-all"
                  />
                </div>

                <Button type="submit" variant="cta" className="w-full py-4 text-sm uppercase tracking-widest font-heading">
                  <Send className="w-4.5 h-4.5 mr-2 animate-pulse" />
                  Submit Request
                </Button>
              </form>
            ) : (
              <div className="py-16 text-center space-y-4 bg-white border border-slate-100 rounded-2xl">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto border border-emerald-500/20">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-xl font-heading">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-sm mx-auto">
                    Thank you for reaching out, <strong className="text-slate-900">{formData.name}</strong>. We have registered your request for <strong className="text-slate-900">{formData.service}</strong>. A Rescue One Air scheduler will contact you at <strong className="text-slate-900">{formData.phone}</strong> in under 15 minutes to confirm.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
