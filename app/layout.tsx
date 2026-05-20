import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyCallButton from "@/components/StickyCallButton";
import ExitIntentModal from "@/components/sections/ExitIntentModal";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rescue One Air Cooling, Heating & Plumbing | Tempe AZ HVAC Experts",
    template: "%s | Rescue One Air Cooling, Heating & Plumbing"
  },
  description: "Rescue One Air provides premium, 24/7 emergency air conditioning repair, heating maintenance, air duct cleaning, water heater installation, and expert plumbing services in Tempe, Chandler, Mesa, Gilbert, Scottsdale, and Phoenix, AZ. Call (602) 536-9593 for same-day service!",
  metadataBase: new URL("http://rescueoneair.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rescue One Air Cooling, Heating & Plumbing | Tempe AZ",
    description: "Phoenix East Valley's trusted cooling, heating, and plumbing specialists. Same-day service, clear upfront pricing, licensed team, and 24/7 support. Call (602) 536-9593.",
    url: "http://rescueoneair.com",
    siteName: "Rescue One Air Cooling, Heating & Plumbing",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rescue One Air Cooling, Heating & Plumbing | HVAC & Plumbing Tempe AZ",
    description: "Phoenix East Valley's trusted cooling, heating, and plumbing specialists. Same-day service, clear upfront pricing, licensed team, and 24/7 support. Call (602) 536-9593.",
  },
  robots: {
    index: true,
    follow: true,
  }
};

// Global LocalBusiness Combined HVAC & Plumbing Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "name": "Rescue One Air Cooling, Heating & Plumbing",
  "image": "http://rescueoneair.com/images/logo.png",
  "@id": "http://rescueoneair.com/#hvac-business",
  "url": "http://rescueoneair.com",
  "telephone": "+16025369593",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "7910 S Kyrene Rd #101",
    "addressLocality": "Tempe",
    "addressRegion": "AZ",
    "postalCode": "85284",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 33.3512,
    "longitude": -111.9460
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59",
      "description": "Open 24 hours for emergency repairs"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/rescueoneair/?utm_source=chatgpt.com"
  ],
  "areaServed": [
    "Tempe, AZ",
    "Chandler, AZ",
    "Mesa, AZ",
    "Gilbert, AZ",
    "Scottsdale, AZ",
    "Phoenix, AZ",
    "Ahwatukee, AZ"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "428"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        
        {/* Sticky Header Navbar */}
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow pt-[72px] md:pt-[80px]">
          {children}
        </main>
        
        {/* Structured visual footer */}
        <Footer />
        
        {/* Mobile Pinned Call Button */}
        <StickyCallButton />

        {/* Exit Intent Capturer Modal */}
        <ExitIntentModal />
      </body>
    </html>
  );
}
