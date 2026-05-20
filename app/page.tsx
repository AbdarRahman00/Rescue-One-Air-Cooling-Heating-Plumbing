import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import TrustIndicators from "@/components/sections/TrustIndicators";
import ServiceCardsGrid from "@/components/sections/ServiceCardsGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FinancingSection from "@/components/sections/FinancingSection";
import MembershipSection from "@/components/sections/MembershipSection";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import ServiceAreasMap from "@/components/sections/ServiceAreasMap";
import FAQSection from "@/components/sections/FAQSection";
import ContactForm from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <div className="relative">
      {/* Visual High-Converting Hero Banner */}
      <HeroSection />

      {/* Trust Credentials Band */}
      <TrustIndicators />

      {/* Dynamic Tab-Filtered Services Grid representing 24 services */}
      <ServiceCardsGrid />

      {/* Editorial Content explaining why we are the preferred contractor */}
      <WhyChooseUs />

      {/* Financing Plans highlighting low interest & deferred options */}
      <FinancingSection />

      {/* Preventative Maintenance VIP club benefits */}
      <MembershipSection />

      {/* Framer Motion Testimonial review slider */}
      <TestimonialSlider />

      {/* Arizona East Valley Service Areas details */}
      <ServiceAreasMap />

      {/* General Business FAQs containing Google Schema script */}
      <FAQSection />

      {/* Detailed Booking Capture Form */}
      <ContactForm />
    </div>
  );
}
