import React from "react";
import { CheckCircle2 } from "lucide-react";
import { AMC_PLANS } from "../data";
import type { AmcPlan } from "../types";

interface AmcPlansSectionProps {
  onSelectPlan: (plan: AmcPlan) => void;
}

export const AmcPlansSection: React.FC<AmcPlansSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="amc" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Annual Maintenance
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Hassle-Free AMC Plans
          </h2>
          <p className="mt-3 text-slate-600">
            Keep your RO membrane healthy and avoid surprise repair bills year-round.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {AMC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-2xl p-7 ${
                plan.recommended
                  ? "border-2 border-sky-600 bg-slate-900 text-white shadow-xl"
                  : "border border-slate-200 bg-white text-slate-900 shadow-sm"
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-sky-500 px-3.5 py-0.5 text-xs font-bold text-slate-950">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p
                  className={`mt-1.5 text-sm ${
                    plan.recommended ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold">
                    ₹{plan.price.toLocaleString("en-IN")}
                  </span>
                  <span
                    className={`text-sm ${
                      plan.recommended ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {plan.duration}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.recommended ? "text-sky-400" : "text-sky-600"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(plan)}
                className={`mt-8 w-full rounded-xl py-3 text-sm font-bold transition ${
                  plan.recommended
                    ? "bg-sky-500 text-slate-950 hover:bg-sky-400"
                    : "bg-slate-900 text-white hover:bg-sky-600"
                }`}
              >
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};