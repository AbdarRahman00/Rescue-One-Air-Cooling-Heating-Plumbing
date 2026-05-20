import React from "react";
import { notFound } from "next/navigation";
import NextLink from "next/link";
import { Star, ShieldCheck, Flame, Wrench, Droplet, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { servicesData } from "@/data/services";
import FAQSection from "@/components/sections/FAQSection";
import ContactForm from "@/components/sections/ContactForm";
import { getBreadcrumbSchema } from "@/lib/schema";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Pre-render all 24 individual landing pages at compile-time for ultimate loading speed
export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({
    slug: slug,
  }));
}

// Generate unique search metadata for local SEO targeting Tempe AZ
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} in Tempe AZ | Rescue One Air`,
    description: `${service.shortDescription} serving Tempe, Chandler, Mesa, Gilbert, Scottsdale, and Phoenix. ROC licensed #318260. Call (602) 536-9593 now!`,
    alternates: {
      canonical: `http://rescueoneair.com/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} in Tempe AZ | Rescue One Air`,
      description: service.shortDescription,
      url: `http://rescueoneair.com/services/${slug}`,
      siteName: "Rescue One Air Cooling, Heating & Plumbing",
      locale: "en_US",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} in Tempe AZ | Rescue One Air`,
      description: service.shortDescription,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData[slug];

  if (!service) {
    notFound();
  }

  // Generate breadcrumb items and JSON-LD schema
  const breadcrumbItems = [
    { name: "Home", item: "http://rescueoneair.com" },
    { name: "Services", item: "http://rescueoneair.com/#services" },
    { name: service.title, item: `http://rescueoneair.com/services/${slug}` },
  ];
  const breadcrumbSchema = getBreadcrumbSchema(breadcrumbItems);

  return (
    <article className="bg-white min-h-screen text-left">
      {/* Inject Breadcrumb Schema for search index snippet enhancements */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb Visual Trail */}
      <div className="bg-slate-50 border-b border-slate-200/50 py-3">
        <nav className="container-custom flex items-center gap-2 text-xs font-semibold text-slate-500">
          <NextLink href="/" className="hover:text-primary">Home</NextLink>
          <ChevronRight className="w-3.5 h-3.5" />
          <NextLink href="/services" className="hover:text-primary">Services</NextLink>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-800 font-bold">{service.title}</span>
        </nav>
      </div>

      {/* Hero Header Section */}
      <section className="relative bg-primary text-white py-16 md:py-24 overflow-hidden">
        {/* Blended decorative backdrop blur */}
        <div className="absolute top-1/4 right-0 w-[400px] h-[300px] bg-secondary/15 rounded-full blur-[100px] -z-0 pointer-events-none" />
        
        <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/25 text-accent text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
              <Star className="w-3.5 h-3.5 fill-accent" />
              <span>ROC Licensed #318260 Contractor</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-black font-heading tracking-tight leading-tight">
              {service.title}
            </h1>
            
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {service.shortDescription}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="#contact" variant="cta" size="md">
                Schedule Service Now
              </Button>
              <a
                href="tel:6025369593"
                className="inline-flex items-center justify-center gap-2 border border-slate-700 bg-slate-900/30 hover:bg-slate-800/40 text-white font-bold py-2.5 px-6 rounded-lg text-sm transition-all"
              >
                Call (602) 536-9593
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 bg-primary-light border border-slate-750 rounded-2xl p-6 space-y-4 hidden lg:block">
            <h4 className="text-xs font-black uppercase text-accent tracking-widest">Tempe Priority Dispatch</h4>
            <p className="text-xs text-slate-300 leading-normal">
              Beat the desert heat or coordinate immediate leak detection support. Our local dispatch fleet is standby.
            </p>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0" />
                <span>24/7 Priority Helpline support</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0" />
                <span>NATE & EPA Certified Specialists</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-450 shrink-0" />
                <span>100% Satisfaction Guarantee</span>
              </li>
            </ul>
          </div>
          
        </div>
      </section>

      {/* Service Overview & Content details */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Detailed Editorial copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900 leading-tight">
                Service Overview
              </h2>
              <p className="text-slate-500 text-sm md:text-base leading-relaxed">
                {service.longOverview}
              </p>
            </div>

            {/* Benefits cards */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-heading text-slate-900">
                Key Benefits of This Service
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.benefits.map((benefit, idx) => (
                  <Card key={idx} className="hover:border-slate-300 hover:shadow-md transition-all duration-300">
                    <CardHeader className="p-5 pb-2">
                      <CardTitle className="text-sm md:text-base font-extrabold flex items-center gap-2 text-primary">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        {benefit.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                      <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                        {benefit.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Why Choose Us citation block */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 md:p-8 space-y-4">
              <h3 className="text-lg md:text-xl font-bold font-heading text-slate-900">
                Why Choose Rescue One Air for {service.title}?
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm text-slate-650 font-medium">
                {service.whyChooseUs.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Star className="w-4 h-4 fill-secondary text-secondary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Booking Contact Form sidebar */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit" id="contact">
            <ContactForm />
          </div>

        </div>
      </section>

      {/* Process Steps checkpoints */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-slate-200/50">
        <div className="container-custom text-left">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900">
              Our Professional Service Process
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-2 leading-relaxed">
              We focus on total engineering precision and clear flat-rate communication. Here is what you can expect during our dispatch:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step) => (
              <div key={step.step} className="bg-white rounded-xl border border-slate-205 p-6 relative shadow-sm hover:shadow-md transition-all">
                <div className="w-9 h-9 rounded-full bg-primary text-white font-extrabold text-sm flex items-center justify-center absolute -top-4 -left-1 shadow-md font-heading">
                  {step.step}
                </div>
                <div className="pt-2 space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm md:text-base leading-snug font-heading">
                    {step.title}
                  </h4>
                  <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localized SEO Copy details */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="container-custom text-left max-w-4xl">
          <div className="bg-primary/5 rounded-2xl border border-primary/10 p-6 md:p-10 space-y-4">
            <h3 className="text-xl md:text-2xl font-black font-heading text-primary flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-secondary shrink-0" />
              {service.localSeoTitle}
            </h3>
            
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              {service.localSeoContent}
            </p>
            
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest pt-2">
              Primary Cities Served: Tempe, Chandler, Mesa, Gilbert, Scottsdale, Phoenix, and Ahwatukee AZ
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic service FAQs */}
      <FAQSection
        customFaqs={service.faqs}
        title={`${service.title} FAQs`}
        subtitle={`Got specific questions about our ${service.title.toLowerCase()}? Explore detailed answers below or call our support team.`}
      />

      {/* Related Services Cards Grid */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="container-custom text-left">
          <h2 className="text-2xl md:text-3xl font-black font-heading text-slate-900 mb-8">
            Related HVAC & Plumbing Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.relatedSlugs.map((relatedSlug) => {
              const rel = servicesData[relatedSlug];
              if (!rel) return null;
              return (
                <div
                  key={relatedSlug}
                  className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <h3 className="font-bold text-slate-900 text-sm md:text-base leading-tight font-heading">
                      {rel.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 line-clamp-3 leading-relaxed">
                      {rel.shortDescription}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
                    <NextLink
                      href={`/services/${relatedSlug}`}
                      className="text-xs font-black uppercase tracking-wider text-secondary hover:text-accent-dark inline-flex items-center gap-1.5 hover:translate-x-0.5 transition-all cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </NextLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </article>
  );
}
