import React, { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { PRODUCTS } from "../data";
import type { Product, ProductCategory } from "../types";

interface ProductsSectionProps {
  onInquireProduct: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  "All",
  "RO Purifiers",
  "Water Softeners",
  "Commercial",
];

export const ProductsSection: React.FC<ProductsSectionProps> = ({ onInquireProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("All");

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="products" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
              Catalog
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Purifiers, Softeners &amp; RO Plants
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition hover:border-sky-300 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                      <Sparkles className="h-3 w-3" />
                      {product.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-xl font-bold text-slate-900">{product.name}</h3>

                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-2xl font-extrabold text-slate-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white p-3 text-xs text-slate-600 border border-slate-100">
                  <div>
                    <span className="block text-slate-400">Capacity</span>
                    <strong className="text-slate-800">{product.capacity}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-400">TDS Support</span>
                    <strong className="text-slate-800">{product.tdsSupport}</strong>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onInquireProduct(product)}
                className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-sky-600"
              >
                Buy / Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};