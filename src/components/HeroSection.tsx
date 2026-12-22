import React from "react";
import { ShieldCheck, Wrench, Droplets, ArrowRight, Clock } from "lucide-react";
 

interface HeroSectionProps {
  onBookService: () => void;
} 

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookService }) => {
  return (
    <section

      id="home"
      className="relative overflow-hidden bg-linear-to-br from-slate-950 via-sky-950 to-slate-900 py-16 text-white sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
            <Droplets className="h-3.5 w-3.5" />
            Sales • Same-Day Repair • Water Softeners
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Pure Drinking Water &amp;{" "}
            <span className="text-sky-400">Scale-Free Homes</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Shiv Swami RO Purifier supplies mineral-balanced RO systems, commercial plants,
            whole-house water softeners, and genuine doorstep repair &amp; AMC support.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Explore Purifiers
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onBookService}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <Wrench className="h-4 w-4 text-sky-300" />
              Book Repair / Softener Visit
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-sky-400" />
              <span className="text-sm text-slate-200">100% Genuine Spares</span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-sky-400" />
              <span className="text-sm text-slate-200">Same-Day Doorstep Visit</span>
            </div>
            <div className="flex items-center gap-3">
              <Droplets className="h-5 w-5 text-sky-400" />
              <span className="text-sm text-slate-200">Free TDS Hardness Test</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              Quick Service Desk
            </p>
            <h2 className="mt-2 text-2xl font-bold">Need Urgent RO or Softener Help?</h2>
            <p className="mt-2 text-sm text-slate-300">
              Low flow, bad taste, pump noise, or hard-water scale on bathroom tiles?
              Our technicians carry membranes, SMPS, pumps, and resin kits.
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
              <li>• Multi-brand RO repair (Kent, Aquaguard, Pureit, Custom)</li>
              <li>• Ion-exchange whole-house water softener setup</li>
              <li>• Annual Maintenance Contracts starting at ₹1,999/yr</li>
            </ul>

            <button
              type="button"
              onClick={onBookService}
              className="mt-6 w-full rounded-xl bg-white py-3 text-sm font-bold text-slate-900 transition hover:bg-sky-50"
            >
              Schedule Technician Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};