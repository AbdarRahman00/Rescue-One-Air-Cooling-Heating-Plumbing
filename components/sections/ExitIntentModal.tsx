"use client";

import React, { useEffect, useState } from "react";
import { X, Flame, ShieldCheck, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    // Check if user has already dismissed or completed this in session storage
    const dismissed = sessionStorage.getItem("exit_intent_dismissed");
    if (dismissed) {
      setHasShown(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if mouse goes above the viewport
      if (e.clientY < 20 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
        sessionStorage.setItem("exit_intent_dismissed", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setSubmitted(true);
    // Simulate API request
    setTimeout(() => {
      setIsOpen(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100 text-left"
          >
            {/* Top Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors z-10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Decorator */}
            <div className="bg-primary text-white p-6 md:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-cta-gradient opacity-10 mix-blend-overlay -z-0" />
              <div className="relative z-10 space-y-2">
                <span className="inline-flex items-center gap-1 bg-accent/20 border border-accent/20 text-accent font-black text-xs uppercase px-2.5 py-0.5 rounded-full tracking-widest">
                  <Flame className="w-3.5 h-3.5 fill-accent" />
                  <span>Limited Time Offer</span>
                </span>
                <h3 className="text-2xl md:text-3xl font-black font-heading leading-tight">
                  Wait! Before You Go...
                </h3>
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-sm">
                  Get a direct **$50 Discount Voucher** toward any cooling repair or plumbing service in Tempe today.
                </p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-6">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                      Enter Your Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(602) 536-9593"
                      className="w-full text-slate-800 text-sm md:text-base border border-slate-200 rounded-lg p-3 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
                    />
                  </div>
                  
                  <Button type="submit" variant="cta" className="w-full py-3.5 text-base">
                    Claim My $50 Coupon Code
                  </Button>

                  <p className="text-center text-[10px] text-slate-400">
                    By submitting, you agree to receive promotional and scheduling texts from Rescue One Air. Consent is not a condition of purchase.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-6 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 text-lg">
                      Coupon Successfully Claimed!
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
                      Use code <strong className="text-primary font-black text-sm">RESCUE50</strong> at booking. We've also texted this to your mobile number!
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Trust Specs */}
              <div className="grid grid-cols-3 gap-3 border-t border-slate-100 pt-5 text-center text-slate-500">
                <div className="space-y-1">
                  <Clock className="w-4 h-4 mx-auto text-secondary" />
                  <div className="text-[10px] font-black text-slate-900 uppercase">Fast Response</div>
                </div>
                <div className="space-y-1 border-x border-slate-100">
                  <ShieldCheck className="w-4 h-4 mx-auto text-secondary" />
                  <div className="text-[10px] font-black text-slate-900 uppercase">Licensed Team</div>
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-black text-secondary block">4.9 Stars</span>
                  <div className="text-[10px] font-black text-slate-900 uppercase">Google Rating</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
