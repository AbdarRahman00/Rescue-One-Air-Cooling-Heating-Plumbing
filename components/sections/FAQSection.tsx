"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generalFAQs, FAQItem } from "@/data/faqs";
import { getFAQSchema } from "@/lib/schema";

interface FAQSectionProps {
  customFaqs?: FAQItem[];
  title?: string;
  subtitle?: string;
}

export default function FAQSection({
  customFaqs,
  title = "Frequently Asked Questions",
  subtitle = "Have questions about our HVAC & Plumbing services? Explore answers below or call our friendly Tempe team for direct support."
}: FAQSectionProps) {
  const faqs = customFaqs || generalFAQs;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Structured FAQ Schema for SEO
  const faqSchema = getFAQSchema(faqs);

  return (
    <section className="py-20 bg-white" id="faq">
      {/* Inject Structured FAQ Schema dynamically */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container-custom max-w-4xl space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-secondary/10 border border-secondary/15 text-secondary text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 leading-tight">
            {title}
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200/80 rounded-xl overflow-hidden shadow-sm bg-slate-50 hover:bg-white hover:border-slate-350 transition-all duration-300 text-left"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="flex items-center justify-between w-full p-5 text-slate-800 font-bold text-sm md:text-base cursor-pointer select-none font-heading"
                >
                  <span className="pr-4">{faq.question}</span>
                  <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0 text-slate-500 shadow-sm">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-550 text-xs md:text-sm leading-relaxed border-t border-slate-200/50 bg-white">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
