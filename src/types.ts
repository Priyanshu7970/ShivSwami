export type ProductCategory = "All" | "RO Purifiers" | "Water Softeners" | "Commercial";

export interface NavLink {
  label: string;
  href: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  price: number;
  originalPrice: number;
  capacity: string;
  stages: string;
  tdsSupport: string;
  features: string[];
  badge?: string;
}

export interface AmcPlan {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  recommended?: boolean;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  service: string;
  comment: string;
}