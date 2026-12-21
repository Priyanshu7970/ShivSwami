import React from "react";
import { ShoppingBag, Wrench, Waves, Check } from "lucide-react";

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const SERVICE_CARDS = [
  {
    title: "RO Sales & Installation",
    description:
      "Domestic RO+UV+UF+Copper purifiers and commercial LPH plants calibrated to your exact water TDS.",
    icon: ShoppingBag,
    points: [
      "Free site inspection & TDS check",
      "Clean wall-mount installation",
      "Manufacturer warranty support",
    ],
  },
  {
    title: "Repair & Filter Servicing",
    description:
      "Fast diagnostics and replacement for membranes, sediment filters, booster pumps, SV valves, and SMPS.",
    icon: Wrench,
    points: [
      "Transparent upfront estimates",
      "Same-day doorstep resolution",
      "Sanitization & tank cleaning",
    ],
  },
  {
    title: "Water Softener Solutions",
    description:
      "Eliminate borewell hardness to protect geysers, taps, tiles, skin, and hair with manual or auto softeners.",
    icon: Waves,
    points: [
      "High-grade ion-exchange resin",
      "Regeneration & salt servicing",
      "Residential & villa capacities",
    ],
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            What We Do
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Complete Water Care Under One Roof
          </h2>
          <p className="mt-3 text-slate-600">
            Whether you are buying a new purifier, fixing a breakdown, or softening hard borewell water.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SERVICE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-sky-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(card.title)}
                  className="mt-7 w-full rounded-xl border border-sky-600 py-2.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-600 hover:text-white"
                >
                  Request {card.title.split(" ")[0]} Service
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};