import React from "react";
import { NAV_LINKS } from "../data";
import {  ShivSwamiLogo } from "./ShivSwamiLogo";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950 text-slate-300">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-sky-400/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Brand & summary */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center rounded-xl bg-white/95 px-4 py-2.5 shadow-sm ring-1 ring-white/20 transition hover:bg-white"
            >
              <ShivSwamiLogo className="h-9 w-auto" />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Reliable RO purifier sales, doorstep repair, AMC plans, and
              hard-water softener systems for homes and businesses.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center text-slate-300 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick highlights / CTA */}
          <div className="rounded-2xl border border-white/10 bg-white/3 p-5 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              Doorstep Support
            </p>
            <p className="mt-2 text-sm text-slate-300">
              Free TDS check, filter replacement &amp; annual maintenance.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Book Service
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Shiv Swami RO Purifier. All rights reserved.</p>
          <p className="text-slate-500">RO Systems · AMC · Water Softeners</p>
        </div>
      </div>
    </footer>
  );
};