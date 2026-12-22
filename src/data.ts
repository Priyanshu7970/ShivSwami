import type { NavLink, Product, AmcPlan, Testimonial } from "./types";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "AMC Plans", href: "#amc" },
  { label: "TDS Checker", href: "#tds-checker" },
  { label: "Contact", href: "#contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "shivswami-aqua-pro",
    name: "Shiv Swami Aqua Pro 12L RO+UV+UF",
    category: "RO Purifiers",
    price: 12999,
    originalPrice: 16500,
    capacity: "12 Liters/Hour",
    stages: "7-Stage Purification",
    tdsSupport: "Up to 2000 ppm",
    features: [
      "RO + UV + UF + TDS Controller",
      "Mineralizer for balanced pH",
      "Food-grade ABS storage tank",
      "Auto shut-off & filter change alert",
    ],
    badge: "Bestseller",
  },
  {
    id: "shiv-swami-copper-alkaline",
    name: "Shiv Swami Copper Alkaline RO+",
    category: "RO Purifiers",
    price: 15499,
    originalPrice: 19999,
    capacity: "15 Liters/Hour",
    stages: "8-Stage with Active Copper",
    tdsSupport: "Up to 2500 ppm",
    features: [
      "Active Copper & Alkaline infusion",
      "Zero water wastage technology",
      "Smart LED purity indicator",
      "1 Year comprehensive warranty",
    ],
    badge: "Premium",
  },
  {
    id: "shiv-swami-soft-1000",
    name: "Shiv Swami Whole House Softener 1000L",
    category: "Water Softeners",
    price: 18999,
    originalPrice: 24000,
    capacity: "1000 Liters/Hour",
    stages: "Ion-Exchange Resin",
    tdsSupport: "Hardness up to 1200 ppm",
    features: [
      "Prevents scale in taps & geysers",
      "Protects hair & skin from hard water",
      "Easy manual/semi-auto regeneration",
      "Durable FRP corrosion-free vessel",
    ],
    badge: "Popular",
  },
  {
    id: "shiv-swami-soft-auto",
    name: "Shiv Swami Auto-Softener 2500L",
    category: "Water Softeners",
    price: 34999,
    originalPrice: 42000,
    capacity: "2500 Liters/Hour",
    stages: "Digital Automatic Multi-Port",
    tdsSupport: "Hardness up to 1800 ppm",
    features: [
      "Fully automatic brine regeneration",
      "Ideal for bungalows & villas",
      "Low salt consumption design",
      "Digital flow meter display",
    ],
  },
  {
    id: "shiv-swami-commercial-50",
    name: "Shiv Swami Commercial 50 LPH RO Plant",
    category: "Commercial",
    price: 38500,
    originalPrice: 46000,
    capacity: "50 Liters/Hour",
    stages: "Dual Membrane RO+UV",
    tdsSupport: "Up to 3000 ppm",
    features: [
      "Heavy-duty stainless steel skid",
      "Ideal for offices, clinics & schools",
      "Dual 100 GPD high-pressure pumps",
      "Low-pressure auto cut-off protection",
    ],
  },
  {
    id: "shiv-swami-commercial-100",
    name: "Shiv Swami Industrial 100 LPH RO System",
    category: "Commercial",
    price: 68000,
    originalPrice: 82000,
    capacity: "100 Liters/Hour",
    stages: "Commercial 4040 Membrane",
    tdsSupport: "Up to 3500 ppm",
    features: [
      "Continuous duty industrial pump",
      "Panel-mounted TDS & pressure gauges",
      "Automatic flushing system",
      "On-site installation included",
    ],
    badge: "Heavy Duty",
  },
];

export const AMC_PLANS: AmcPlan[] = [
  {
    id: "silver",
    name: "Silver Care",
    price: 1999,
    duration: "per year",
    description: "Essential routine servicing for low-to-medium TDS water.",
    features: [
      "3 Scheduled preventive visits",
      "Free sediment & carbon filter check",
      "TDS calibration & leakage inspection",
      "Priority breakdown support (24 hrs)",
      "Spare parts & membrane charged extra",
    ],
  },
  {
    id: "gold",
    name: "Gold Comprehensive",
    price: 3999,
    duration: "per year",
    description: "Complete peace of mind with major filter replacements included.",
    recommended: true,
    features: [
      "4 Scheduled preventive visits",
      "Pre-filter, sediment & carbon included",
      "1 RO Membrane replacement included",
      "Unlimited free breakdown visits",
      "Same-day technician dispatch",
    ],
  },
  {
    id: "platinum",
    name: "Platinum Plus",
    price: 5499,
    duration: "per year",
    description: "All-inclusive protection including electrical & pump coverage.",
    features: [
      "4 Scheduled preventive visits",
      "All filters + RO Membrane + UV Lamp",
      "Booster pump & SMPS adapter covered",
      "Unlimited emergency repair visits",
      "Free shifting/re-installation once a year",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rajesh Sharma",
    location: "Katangi, MP",
    rating: 5,
    service: "RO Installation",
    comment:
      "Got the Shiv Swami Aqua Pro installed at home. The technician checked our borewell TDS, calibrated the mineralizer properly, and finished neatly within an hour.",
  },
  {
    id: "t2",
    name: "Sneha Deshmukh",
    location: "Pune, MH",
    rating: 5,
    service: "Water Softener",
    comment:
      "Hard water was ruining our bathroom fittings and causing hair fall. Their 1000L water softener completely solved the scaling issue in just a week!",
  },
  {
    id: "t3",
    name: "Vikram Patel",
    location: "Balaghat, MP",
    rating: 5,
    service: "Gold AMC & Repair",
    comment:
      "Booked an urgent repair when our RO pump stopped working. Technician arrived the same afternoon with genuine spare parts at a very fair price.",
  },
];