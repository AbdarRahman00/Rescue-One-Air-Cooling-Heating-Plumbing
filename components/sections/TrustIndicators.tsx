import React from "react";
import { ShieldCheck, Star, Users, Award, Hammer, GraduationCap } from "lucide-react";

export default function TrustIndicators() {
  const indicators = [
    {
      title: "ROC Licensed #318260",
      description: "Fully licensed, bonded, and insured in Arizona for total homeowner protection.",
      icon: Hammer,
      iconColor: "text-accent"
    },
    {
      title: "NATE Certified",
      description: "Our HVAC specialists hold NATE certifications, representing the gold standard in tech training.",
      icon: GraduationCap,
      iconColor: "text-blue-500"
    },
    {
      title: "4.9 Google Rating",
      description: "Consistently rated 5 stars by hundreds of your local Tempe & East Valley neighbors.",
      icon: Star,
      iconColor: "text-amber-500"
    },
    {
      title: "Family Owned & Local",
      description: "We are local Tempe residents focused on honest work, safety, and community loyalty.",
      icon: Users,
      iconColor: "text-emerald-500"
    }
  ];

  return (
    <section className="py-10 bg-slate-50 border-y border-slate-200/80">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {indicators.map((item, idx) => (
            <div
              key={idx}
              className="flex gap-4 items-start bg-white p-5 rounded-xl border border-slate-200/60 shadow-sm text-left hover:shadow-md transition-all duration-300"
            >
              <div className={`w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 ${item.iconColor}`}>
                <item.icon className="w-5.5 h-5.5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-sm font-heading leading-tight">
                  {item.title}
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
