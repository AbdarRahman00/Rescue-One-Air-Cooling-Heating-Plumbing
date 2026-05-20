"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, MessageSquareQuote, CheckCircle } from "lucide-react";
import { reviewsData } from "@/data/reviews";

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Auto-advance reviews
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviewsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviewsData.length) % reviewsData.length);
  };

  const activeReview = reviewsData[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  return (
    <section className="py-20 bg-white" id="reviews">
      <div className="container-custom space-y-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 text-primary-light font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full">
            <CheckCircle className="w-3.5 h-3.5 text-secondary animate-pulse" />
            <span>Customer Testimonials</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
            What Your Tempe Neighbors Are Saying
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            We are committed to delivering 5-star service on every diagnostic visit, repair call, and full system install. Here are real testimonials from local homeowners.
          </p>
        </div>

        {/* Testimonial slider shell */}
        <div className="relative max-w-3xl mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-12 shadow-sm min-h-[320px] flex flex-col justify-between overflow-hidden text-left">
          
          <div className="absolute top-6 right-8 text-slate-200/80 -z-0 pointer-events-none">
            <MessageSquareQuote className="w-24 h-24 rotate-12" />
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-between space-y-6">
            
            {/* Rating Stars */}
            <div className="flex items-center gap-1 text-amber-500 fill-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500" />
              ))}
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-2 bg-slate-200/50 px-2.5 py-0.5 rounded-full">
                {activeReview.service}
              </span>
            </div>

            {/* Testimonial Text with slide animation */}
            <div className="overflow-hidden min-h-[120px] flex items-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.p
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="text-slate-650 text-sm md:text-base leading-relaxed font-medium italic"
                >
                  "{activeReview.text}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Reviewer Details */}
            <div className="flex items-center justify-between border-t border-slate-200/50 pt-6">
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 text-sm md:text-base font-heading">
                  {activeReview.name}
                </span>
                <span className="text-xs text-slate-500">
                  {activeReview.location} — {activeReview.date}
                </span>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors shadow-sm cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 transition-colors shadow-sm cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
          
        </div>

      </div>
    </section>
  );
}
