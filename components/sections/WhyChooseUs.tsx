import React from "react";
import { ShieldAlert, Compass, Star, PiggyBank, HeartHandshake, PhoneCall } from "lucide-react";
import Button from "@/components/ui/Button";

export default function WhyChooseUs() {
  const points = [
    {
      title: "24/7 Rapid Priority Dispatch",
      description: "When your AC breaks in 110°F summer or plumbing floods your home, we dispatch standby crews immediately.",
      icon: PhoneCall,
      bgColor: "bg-cyan-50 text-cyan-600 border-cyan-100"
    },
    {
      title: "Licensed ROC #318260 Specialists",
      description: "Our HVAC specialists and plumbers undergo absolute safety background checks and NATE/EPA certification tests.",
      icon: Compass,
      bgColor: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      title: "Zero Hidden Diagnostic Surprises",
      description: "We provide written flat-rate proposals before beginning any work, giving you total pricing clarity upfront.",
      icon: PiggyBank,
      bgColor: "bg-emerald-50 text-emerald-600 border-emerald-100"
    },
    {
      title: "100% Satisfaction Guarantee",
      description: "We stand behind all labor, parts, and full equipment replacements with our robust satisfaction warranty.",
      icon: HeartHandshake,
      bgColor: "bg-purple-50 text-purple-650 border-purple-100"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200/50" id="why-choose-us">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column: Headline and Badges */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-1 bg-primary/10 border border-primary/15 text-primary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-primary text-primary" />
              <span>The Rescue One Standard</span>
            </span>
            
            <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
              Why Phoenix East Valley Families Trust Rescue One Air
            </h2>
            
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              We aren't a massive corporate conglomerate. Rescue One Air is a locally owned, family-operated team based in Tempe, Arizona. We live in the very community we serve, giving us a personal investment in keeping your cooling, heating, and plumbing systems operating perfectly.
            </p>

            <div className="p-5 bg-white border border-slate-200/80 rounded-xl shadow-sm space-y-3">
              <div className="font-bold text-slate-800 text-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Arizona Registrar of Contractors Registered</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                We strictly operate under Arizona ROC licence #318260. We strictly follow municipal codes, secure all necessary permits, and carry premium liability coverage to keep your property fully protected.
              </p>
            </div>

            <Button href="#booking" variant="primary" size="lg" className="w-full sm:w-auto uppercase tracking-wider text-xs font-heading">
              Request Free Estimate
            </Button>
          </div>

          {/* Right Column: Key Features Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {points.map((point, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200/60 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${point.bgColor}`}>
                  <point.icon className="w-5.5 h-5.5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-sm font-heading leading-tight">
                    {point.title}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
