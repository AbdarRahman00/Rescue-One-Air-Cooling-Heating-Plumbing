"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, ShieldCheck, Flame, Wrench, Droplet, Star, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

// Services organized for Navbar mega-menu matching the 24 required pages
const navbarServices = {
  cooling: {
    title: "Cooling Services",
    items: [
      { name: "AC Repair", href: "/services/ac-repair" },
      { name: "AC Installation", href: "/services/ac-installation" },
      { name: "AC Replacement", href: "/services/ac-replacement" },
      { name: "AC Maintenance", href: "/services/ac-maintenance" },
      { name: "Emergency AC Repair", href: "/services/emergency-ac-repair" },
      { name: "Ductless Mini Splits", href: "/services/ductless-mini-splits" },
      { name: "Air Handlers", href: "/services/air-handlers" },
    ],
  },
  heating: {
    title: "Heating Services",
    items: [
      { name: "Furnace Repair", href: "/services/furnace-repair" },
      { name: "Furnace Installation", href: "/services/furnace-installation" },
      { name: "Heating Maintenance", href: "/services/heating-maintenance" },
      { name: "Heat Pumps", href: "/services/heat-pumps" },
    ],
  },
  iaq: {
    title: "Indoor Air Quality",
    items: [
      { name: "Air Duct Cleaning", href: "/services/air-duct-cleaning" },
      { name: "Air Filters", href: "/services/air-filters" },
      { name: "Air Quality Solutions", href: "/services/indoor-air-quality" },
      { name: "Aeroseal Duct Sealing", href: "/services/aeroseal-duct-sealing" },
    ],
  },
  plumbing: {
    title: "Plumbing Services",
    items: [
      { name: "Drain Cleaning", href: "/services/drain-cleaning" },
      { name: "Sewer Line Services", href: "/services/sewer-line-services" },
      { name: "Water Heater Repair", href: "/services/water-heater-repair" },
      { name: "Water Heater Installation", href: "/services/water-heater-installation" },
      { name: "Leak Detection", href: "/services/leak-detection" },
      { name: "Repiping", href: "/services/repiping" },
      { name: "Water Treatment", href: "/services/water-treatment" },
      { name: "Plumbing Repairs", href: "/services/plumbing-repairs" },
      { name: "Fixture Installation", href: "/services/fixture-installation" },
    ],
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route changes
  useEffect(() => {
    setIsOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-primary shadow-md border-b border-primary-light/40 py-2.5"
          : "bg-primary/95 md:bg-primary/90 backdrop-blur-md border-b border-white/5 py-4"
      )}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-cta-gradient flex items-center justify-center text-white shadow-md shadow-accent/20">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg md:text-xl font-black text-white tracking-tight leading-none flex items-center gap-1 font-heading">
                  RESCUE ONE
                  <span className="text-accent text-xs font-black px-1.5 py-0.5 bg-accent/15 rounded">AIR</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest mt-1 uppercase leading-none">
                  Cooling, Heating & Plumbing
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-4.5">
            <Link
              href="/"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/about" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              About
            </Link>

            {/* Services Dropdown Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                className={cn(
                  "flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent py-1 cursor-pointer",
                  pathname.startsWith("/services") ? "text-accent" : "text-slate-300"
                )}
              >
                Services
                <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", servicesDropdownOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 mt-3 w-[980px] bg-primary-light border border-slate-700/50 rounded-xl shadow-2xl p-6 grid grid-cols-4 gap-6 text-left"
                  >
                    {/* Cooling */}
                    <div>
                      <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest border-b border-slate-700/50 pb-2 mb-3">
                        <Flame className="w-4 h-4 text-accent animate-pulse" />
                        {navbarServices.cooling.title}
                      </div>
                      <ul className="space-y-2">
                        {navbarServices.cooling.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-xs text-slate-300 hover:text-accent hover:translate-x-1 transition-all py-0.5 font-medium"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Heating */}
                    <div>
                      <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest border-b border-slate-700/50 pb-2 mb-3">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                        {navbarServices.heating.title}
                      </div>
                      <ul className="space-y-2">
                        {navbarServices.heating.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-xs text-slate-300 hover:text-accent hover:translate-x-1 transition-all py-0.5 font-medium"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* IAQ */}
                    <div>
                      <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest border-b border-slate-700/50 pb-2 mb-3">
                        <Wind className="w-4 h-4 text-emerald-400" />
                        {navbarServices.iaq.title}
                      </div>
                      <ul className="space-y-2">
                        {navbarServices.iaq.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-xs text-slate-300 hover:text-accent hover:translate-x-1 transition-all py-0.5 font-medium"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Plumbing */}
                    <div>
                      <div className="flex items-center gap-2 text-white font-black text-xs uppercase tracking-widest border-b border-slate-700/50 pb-2 mb-3">
                        <Droplet className="w-4 h-4 text-blue-400" />
                        {navbarServices.plumbing.title}
                      </div>
                      <ul className="space-y-2">
                        {navbarServices.plumbing.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="block text-xs text-slate-300 hover:text-accent hover:translate-x-1 transition-all py-0.5 font-medium"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/financing"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/financing" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Financing
            </Link>

            <Link
              href="/membership"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/membership" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Membership
            </Link>

            <Link
              href="/service-areas"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/service-areas" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Service Areas
            </Link>

            <Link
              href="/reviews"
              className={cn(
                "hidden xl:block text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/reviews" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Reviews
            </Link>

            <Link
              href="/blog"
              className={cn(
                "hidden xl:block text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/blog" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Blog
            </Link>

            <Link
              href="/contact"
              className={cn(
                "text-[11px] font-extrabold uppercase tracking-wider transition-colors hover:text-accent cursor-pointer",
                pathname === "/contact" ? "text-accent border-b-2 border-accent pb-1" : "text-slate-300"
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right Dispatch Phone CTA */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4.5">
            <a
              href="tel:6025369593"
              className="flex items-center gap-2 group text-white hover:text-accent font-bold text-sm text-left transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] text-slate-400 font-bold tracking-wider leading-none uppercase flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  24/7 Dispatch
                </span>
                <span className="text-sm font-black tracking-tight font-heading mt-0.5">(602) 536-9593</span>
              </div>
            </a>
            <Button href="/contact" variant="cta" size="sm" className="font-heading tracking-wider text-[10px] uppercase px-3 py-2 shrink-0">
              Book Service
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-white/5 rounded transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Slide-out Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-primary-light border-t border-slate-700/50 overflow-hidden shadow-inner text-left"
          >
            <div className="px-4 py-6 space-y-3.5 max-h-[82vh] overflow-y-auto">
              <Link
                href="/"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/" ? "text-accent" : "text-slate-300"
                )}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/about" ? "text-accent" : "text-slate-300"
                )}
              >
                About
              </Link>

              {/* Mobile Services Accordion */}
              <div className="border-b border-slate-800">
                <button
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="flex items-center justify-between w-full text-left text-base font-bold py-1.5 text-slate-300"
                >
                  <span>Services</span>
                  <ChevronDown className={cn("w-5 h-5 transition-transform duration-200", mobileServicesOpen && "rotate-180")} />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-3 py-2 space-y-4 border-l border-slate-700 bg-primary/20 rounded-r-md p-2.5 my-1"
                    >
                      {/* Cooling */}
                      <div>
                        <div className="text-xs font-black uppercase text-accent tracking-widest mb-1.5 flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5" />
                          Cooling
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {navbarServices.cooling.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-xs text-slate-300 hover:text-accent py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Heating */}
                      <div>
                        <div className="text-xs font-black uppercase text-accent tracking-widest mb-1.5 flex items-center gap-1">
                          <Star className="w-3.5 h-3.5" />
                          Heating
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {navbarServices.heating.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-xs text-slate-300 hover:text-accent py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* IAQ */}
                      <div>
                        <div className="text-xs font-black uppercase text-accent tracking-widest mb-1.5 flex items-center gap-1">
                          <Wind className="w-3.5 h-3.5" />
                          Indoor Air Quality
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {navbarServices.iaq.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-xs text-slate-300 hover:text-accent py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Plumbing */}
                      <div>
                        <div className="text-xs font-black uppercase text-accent tracking-widest mb-1.5 flex items-center gap-1">
                          <Droplet className="w-3.5 h-3.5" />
                          Plumbing
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                          {navbarServices.plumbing.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="text-xs text-slate-300 hover:text-accent py-1"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/financing"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/financing" ? "text-accent" : "text-slate-300"
                )}
              >
                Financing
              </Link>
              <Link
                href="/membership"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/membership" ? "text-accent" : "text-slate-300"
                )}
              >
                Membership
              </Link>
              <Link
                href="/service-areas"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/service-areas" ? "text-accent" : "text-slate-300"
                )}
              >
                Service Areas
              </Link>
              <Link
                href="/reviews"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/reviews" ? "text-accent" : "text-slate-300"
                )}
              >
                Reviews
              </Link>
              <Link
                href="/blog"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/blog" ? "text-accent" : "text-slate-300"
                )}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "block text-base font-bold py-1.5 border-b border-slate-800",
                  pathname === "/contact" ? "text-accent" : "text-slate-300"
                )}
              >
                Contact
              </Link>

              {/* Mobile Phone & CTAs */}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:6025369593"
                  className="flex items-center justify-center gap-2 w-full bg-cta-gradient text-white font-bold py-3.5 px-4 rounded-md shadow"
                >
                  <Phone className="w-5 h-5 animate-pulse" />
                  <span>Call (602) 536-9593</span>
                </a>
                <Button href="/contact" variant="outline" className="w-full text-center text-slate-300 border-slate-700 hover:bg-slate-800 py-3">
                  Book Online
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
