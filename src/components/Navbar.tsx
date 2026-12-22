import React, { useState } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { NAV_LINKS } from "../data";
import { ShivSwamiLogo } from "./ShivSwamiLogo";

interface NavbarProps {
  onBookService: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookService }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" aria-label="Pari RO Purifier Home">
          <ShivSwamiLogo className="h-10 w-10" />
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-sky-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
          >
            <PhoneCall className="h-4 w-4 text-sky-600" />
            Call Now
          </a>
          <button
            type="button"
            onClick={onBookService}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Book Service
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-sky-600"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <a
                href="tel:+919876543210"
                className="flex-1 rounded-lg border border-slate-200 py-2 text-center text-sm font-semibold text-slate-700"
              >
                Call Now
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookService();
                }}
                className="flex-1 rounded-lg bg-sky-600 py-2 text-sm font-semibold text-white"
              >
                Book Service
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};