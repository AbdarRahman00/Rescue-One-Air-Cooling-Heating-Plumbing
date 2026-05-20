import React from "react";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import { Star, ShieldCheck, MessageSquareQuote } from "lucide-react";

export default function ReviewsPage() {
  return (
    <div className="bg-white py-12 text-left">
      {/* Mini Hero Banner */}
      <div className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="container-custom relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-accent" />
            <span>4.9 Stars Customer Score</span>
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
            Customer Reviews
          </h1>
          <p className="text-slate-350 text-sm md:text-base leading-relaxed max-w-xl">
            See why hundreds of Arizona homeowners rate Rescue One Air as their preferred cooling, heating, and plumbing contractor. 100% real reviews from local neighbors.
          </p>
        </div>
      </div>

      {/* Main Reviews Slider */}
      <TestimonialSlider />

      {/* Static detailed review grid for credibility */}
      <div className="container-custom pb-20 space-y-8">
        <div className="max-w-2xl text-left space-y-3">
          <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900 leading-tight">
            Recent Feedback From The Phoenix Valley
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">
            Read real feedback left by home and business owners across Tempe, Chandler, Mesa, and Gilbert.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-amber-500 fill-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verified Customer</span>
            </div>
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed italic">
              "We had a major toilet leak that was warped in our master bath. Rescue One Air had a plumber out the next morning, completed a clean fixture swap with braided steel lines, and sealed everything perfectly. A+ work!"
            </p>
            <div className="font-bold text-slate-800 text-xs font-heading">
              - Rebecca S., Tempe AZ
            </div>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex gap-1 text-amber-500 fill-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
                <Star className="w-4 h-4 fill-amber-500" />
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Verified Customer</span>
            </div>
            <p className="text-slate-650 text-xs md:text-sm leading-relaxed italic">
              "Their seasonal cooling tune-up is exceptional. The tech washed down the outdoor condenser coils, checked refrigerant, and cleared the drain lines. Our AC runs noticeably quieter and utility bills dropped!"
            </p>
            <div className="font-bold text-slate-800 text-xs font-heading">
              - Arthur M., Chandler AZ
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
