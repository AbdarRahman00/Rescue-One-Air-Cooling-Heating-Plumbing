export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: "HVAC" | "Plumbing" | "Air Quality";
  date: string;
  readTime: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "survive-tempe-summer-ac-tips",
    title: "How to Optimize Your AC for Extreme Tempe Summers",
    excerpt: "Learn the optimal thermostat configurations, maintenance tips, and minor adjustments that will help your cooling system survive Arizona's summer heat.",
    content: "When summer hit Tempe, AZ, temperatures can routinely exceed 115°F. During these extreme conditions, your air conditioner runs harder and longer than in almost any other climate, which drastically increases your utility bills and risks premature compressor failure. To keep your home cool and protect your system, follow these vital HVAC tips: \n\n1. **Maintain the Optimal Temperature**: Set your thermostat to 78°F when home, and bump it to 82°F when away. Using a smart programmable thermostat can save you up to 10% on cooling costs.\n2. **Replace Air Filters Monthly**: Clogged filters choke return airflow, forcing the blower motor to draw higher currents and freeze the evaporator coil. Switch your filter every 30 days during summer.\n3. **Clear the Outdoor Condenser**: Your outdoor AC compressor needs breathing room to release hot air. Clear away any desert brush, weeds, or debris, and wash the coils down with a low-pressure garden hose to remove sand.",
    category: "HVAC",
    date: "May 15, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
  },
  {
    slug: "hard-water-plumbing-damage-tempe",
    title: "How Hard Water Quietly Corrodes Tempe Plumbing",
    excerpt: "Tempe has some of the hardest water in the US. Discover how mineral deposits damage your water heater and how a whole-home water softener can save you money.",
    content: "With water hardness levels averaging 15 to 22 grains per gallon, Phoenix Valley residents cope with extremely hard water. While hard water is safe to drink, its high calcium and magnesium content causes severe, invisible damage to your plumbing system:\n\n1. **Sediment Inside Water Heaters**: Hard water minerals crystallize and settle at the bottom of your water heater, creating an insulating layer that buries the lower heating element or creates hot spots in gas tanks, cracking the steel lining.\n2. **Clogged Plumbing Fixtures**: Calcium scale deposits inside faucet aerators and showerheads restrict water pressure and leave ugly white crusty spots.\n3. **Seized Shut-off Valves**: Over time, scale builds up inside emergency shut-off valves, causing them to seize. If a pipe bursts, you won't be able to turn off the water easily.\n\nInstalling a whole-home water softener removes these hard water minerals before they enter your home, extending the life of your appliances, pipes, and fixtures.",
    category: "Plumbing",
    date: "April 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80"
  }
];
