import React, { useState } from "react";
import { Droplets, AlertTriangle, CheckCircle } from "lucide-react";

interface TdsCheckerSectionProps {
  onBookWithTds: (summary: string) => void;
}

export const TdsCheckerSection: React.FC<TdsCheckerSectionProps> = ({ onBookWithTds }) => {
  const [tds, setTds] = useState<number>(650);

  const getRecommendation = (value: number) => {
    if (value <= 300) {
      return {
        status: "Low–Moderate TDS",
        badgeClass: "bg-emerald-100 text-emerald-800",
        recommendation: "UV + UF Purifier or RO with TDS Controller set to bypass",
        softenerAdvice: "Water softener usually not required unless hardness is high.",
      };
    }
    if (value <= 1200) {
      return {
        status: "High Borewell TDS",
        badgeClass: "bg-amber-100 text-amber-800",
        recommendation: "Shiv Swami Aqua Pro 12L RO+UV+UF+Mineralizer",
        softenerAdvice: "Whole-house 1000L Water Softener recommended for bathrooms.",
      };
    }
    return {
      status: "Very High / Brackish TDS",
      badgeClass: "bg-rose-100 text-rose-800",
      recommendation: "Shiv Swami Copper Alkaline RO+ with heavy-duty membrane & AMC",
      softenerAdvice: "Auto-Softener 2500L + pre-treatment recommended.",
    };
  };

  const info = getRecommendation(tds);

  return (
    <section id="tds-checker" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-sky-100 bg-linear-to-br from-sky-50 to-slate-50 p-7 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-700">
                <Droplets className="h-4 w-4" />
                Interactive Water Guide
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                TDS &amp; Hardness Recommendation Tool
              </h2>
            </div>
            <span className={`rounded-full px-3.5 py-1 text-xs font-bold ${info.badgeClass}`}>
              {info.status}
            </span>
          </div>

          <div className="mt-8">
            <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
              <label htmlFor="tds-slider">Water TDS Level</label>
              <span className="text-lg font-extrabold text-sky-700">{tds} ppm</span>
            </div>
            <input
              id="tds-slider"
              type="range"
              min={50}
              max={2500}
              step={25}
              value={tds}
              onChange={(e) => setTds(Number(e.target.value))}
              className="mt-3 h-2.5 w-full cursor-pointer accent-sky-600"
            />
            <div className="mt-1.5 flex justify-between text-xs text-slate-500">
              <span>50 ppm (Soft)</span>
              <span>1000 ppm (Hard)</span>
              <span>2500 ppm (Brackish)</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CheckCircle className="h-4 w-4 text-sky-600" />
                Recommended Purifier
              </div>
              <p className="mt-2 text-sm text-slate-600">{info.recommendation}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                Softener Guidance
              </div>
              <p className="mt-2 text-sm text-slate-600">{info.softenerAdvice}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onBookWithTds(`TDS Check (${tds} ppm) - ${info.recommendation}`)}
            className="mt-6 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Book Free On-Site TDS Verification
          </button>
        </div>
      </div>
    </section>
  );
};