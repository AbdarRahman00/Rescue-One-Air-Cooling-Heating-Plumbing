"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Droplet, Wind, Star, ArrowRight, Wrench, Shield, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import Badge from "@/components/ui/Badge";

const categories = [
  { id: "all", label: "All Services", icon: Wrench },
  { id: "cooling", label: "Cooling / AC", icon: Flame },
  { id: "heating", label: "Heating", icon: Star },
  { id: "iaq", label: "Air Quality", icon: Wind },
  { id: "plumbing", label: "Plumbing", icon: Droplet },
];

export default function ServiceCardsGrid() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredServices = Object.values(servicesData).filter((service) => {
    if (activeTab === "all") return true;
    return service.category === activeTab;
  });

  return (
    <section className="py-20 bg-white" id="services">
      <div className="container-custom space-y-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1 bg-secondary/10 border border-secondary/15 text-secondary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <Wrench className="w-3.5 h-3.5" />
            <span>Our Service Specialties</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
            HVAC & Plumbing Solutions Designed For Tempe Residents
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Choose a category to explore our 24 specialized heating, cooling, indoor air quality, and plumbing services. Every call is backed by ROC licensing and same-day priority dispatch.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-3xl mx-auto border-b border-slate-100 pb-6">
          {categories.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-wider px-4 py-2.5 rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary border-primary text-white shadow-md shadow-primary/10"
                    : "bg-slate-50 border-slate-200/80 text-slate-650 hover:bg-slate-100"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-accent animate-pulse" : "text-slate-505"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={service.slug}
                  className="group bg-white rounded-2xl border border-slate-250/70 p-6 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between text-left"
                >
                  <div className="space-y-4">
                    {/* Header Icon + Category Badge */}
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary group-hover:bg-cta-gradient group-hover:text-white transition-all shadow-inner">
                        {service.category === "cooling" && <Flame className="w-5.5 h-5.5 text-accent group-hover:text-white" />}
                        {service.category === "heating" && <Star className="w-5.5 h-5.5 text-amber-500 fill-amber-500/10 group-hover:text-white group-hover:fill-transparent" />}
                        {service.category === "iaq" && <Wind className="w-5.5 h-5.5 text-emerald-500 group-hover:text-white" />}
                        {service.category === "plumbing" && <Droplet className="w-5.5 h-5.5 text-blue-500 group-hover:text-white" />}
                      </div>
                      <Badge variant={service.category === "cooling" ? "accent" : service.category === "plumbing" ? "secondary" : "outline"} className="capitalize">
                        {service.category === "iaq" ? "Air Quality" : service.category}
                      </Badge>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-2">
                      <h3 className="text-lg font-black font-heading text-slate-900 group-hover:text-primary transition-colors leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-slate-500 text-xs md:text-sm leading-relaxed line-clamp-3">
                        {service.shortDescription}
                      </p>
                    </div>

                    {/* Bullet Indicators */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-50">
                      {service.benefits.slice(0, 2).map((benefit, bidx) => (
                        <div key={bidx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{benefit.title}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Footer link */}
                  <div className="pt-6 mt-6 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-secondary group-hover:text-accent-dark hover:gap-2 transition-all cursor-pointer"
                    >
                      <span>Explore Service Page</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
