export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  service: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: "1",
    name: "Mark T.",
    location: "Tempe, AZ",
    rating: 5,
    date: "May 2026",
    text: "Our AC stopped blowing cold air on a Saturday night. Rescue One Air had a technician out in under two hours! He quickly diagnosed a bad capacitor, replaced it from his truck inventory, and had our house cooling again in minutes. Extremely honest and professional!",
    service: "AC Repair"
  },
  {
    id: "2",
    name: "Sarah M.",
    location: "Chandler, AZ",
    rating: 5,
    date: "April 2026",
    text: "We used Rescue One to replace our old water heater with a premium tankless model. The plumbers were incredibly clean, respectul, and took the time to explain the new setup. Having endless hot water is a game changer! Highly recommend their team.",
    service: "Water Heater Installation"
  },
  {
    id: "3",
    name: "John K.",
    location: "Mesa, AZ",
    rating: 5,
    date: "May 2026",
    text: "Outstanding service from start to finish! We had a hidden slab leak that was causing our water bill to spike. Their electronic leak detection located it in minutes without destroying our flooring, and they routed a clean PEX bypass through the walls.",
    service: "Leak Detection"
  },
  {
    id: "4",
    name: "Elena R.",
    location: "Gilbert, AZ",
    rating: 5,
    date: "March 2026",
    text: "We upgraded our 15-year-old AC unit to a high-efficiency SEER2 heat pump. Rescue One ran full Manual J load calculations, sized the system perfectly, and walked us through Vercel-ready financing and local utility rebates. Our utility bill is already 35% lower!",
    service: "AC Replacement"
  },
  {
    id: "5",
    name: "David L.",
    location: "Scottsdale, AZ",
    rating: 5,
    date: "February 2026",
    text: "I booked their whole-house duct cleaning after a remodeling project left a ton of drywall dust in our system. The crew did a fantastic job, used high-power vacuum hoses, and even fogged an antimicrobial sanitizer. The air smells completely fresh now!",
    service: "Air Duct Cleaning"
  }
];
