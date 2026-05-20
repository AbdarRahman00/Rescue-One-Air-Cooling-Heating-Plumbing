"use client";

import React, { useState } from "react";
import { Phone, Calendar, Star, ShieldCheck, Flame, Clock, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", service: "AC Repair" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  const trustBadges = [
    { text: "Same-Day Priority Dispatch", icon: Clock },
    { text: "Licensed, Bonded, Insured ROC #318260", icon: ShieldCheck },
    { text: "4.9 Google Star Rating", icon: Star }
  ];

  return (
    <section className="relative pt-32 pb-20 md:py-36 bg-primary text-white overflow-hidden text-left">
      {/* Decorative Blur Vectors */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/15 rounded-full blur-[100px] -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] -z-0 pointer-events-none" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Copywriting */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {/* Emergency Alert pill */}
              <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/25 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full animate-bounce">
                <Flame className="w-3.5 h-3.5 fill-accent" />
                <span>Tempe's 24/7 HVAC & Plumbing Rescue</span>
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-tight tracking-tight text-white">
                Beat the Arizona Heat With <span className="text-gradient">Rescue One Air</span>
              </h1>
              
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl">
                Struggling with a broken AC, blocked sewer line, or leaking water heater in Tempe? Get fast, honest, same-day service from certified heating, cooling, and plumbing experts.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            >
              <a
                href="tel:6025369593"
                className="inline-flex items-center justify-center gap-2.5 bg-cta-gradient text-white font-black py-4 px-8 rounded-lg shadow-lg shadow-accent/15 hover:opacity-95 transition-all text-base text-center"
              >
                <Phone className="w-5 h-5 animate-pulse" />
                <span>Call (602) 536-9593</span>
              </a>
              <Button href="#booking" variant="outline" size="lg" className="border-slate-500 text-slate-200 hover:bg-slate-800/40">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Online
              </Button>
            </motion.div>

            {/* Trust bullet checklist */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80"
            >
              {trustBadges.map((badge, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-300">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-accent shrink-0">
                    <badge.icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="leading-tight text-left">{badge.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Dynamic Booking Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 w-full max-w-md mx-auto"
            id="booking"
          >
            <div className="bg-primary-light border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl relative">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-accent text-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                Fast Response
              </div>
              
              <div className="text-left space-y-2 mb-6">
                <h3 className="text-xl md:text-2xl font-black font-heading text-white">
                  Schedule Your Rescue
                </h3>
                <p className="text-slate-400 text-xs md:text-sm">
                  Fill in your details for prompt scheduling or emergency service dispatch.
                </p>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full text-white bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-accent text-sm transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(602) 536-9593"
                      className="w-full text-white bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-accent text-sm transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Service Category Needed
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full text-white bg-slate-900 border border-slate-700 rounded-lg p-3 outline-none focus:border-accent text-sm transition-all cursor-pointer"
                    >
                      <option>AC Repair</option>
                      <option>AC Installation</option>
                      <option>Heating Service</option>
                      <option>Plumbing Service</option>
                      <option>Water Heater Upgrade</option>
                      <option>Air Duct Cleaning</option>
                    </select>
                  </div>

                  <Button type="submit" variant="cta" className="w-full py-3.5 text-sm uppercase tracking-wider font-heading">
                    Book My Appointment Now
                  </Button>

                  <p className="text-center text-[10px] text-slate-400">
                    🔒 Rest assured, your details are fully protected and never shared.
                  </p>
                </form>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-white text-xl font-heading">
                      Booking Request Received!
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed max-w-xs mx-auto">
                      Thank you, <strong className="text-white">{formData.name}</strong>. A Rescue One Air dispatcher will contact you at <strong className="text-white">{formData.phone}</strong> in under 15 minutes to confirm your scheduling time.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
