import React from "react";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "../data";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Customer Reviews
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Trusted by Local Homes &amp; Businesses
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{item.comment}”
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="font-bold text-slate-900">{item.name}</div>
                <div className="text-xs text-slate-500">
                  {item.location} • {item.service}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};