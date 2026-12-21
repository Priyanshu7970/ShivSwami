import React, { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import type { Product } from "../types";

interface ProductInquiryModalProps {
  product: Product | null;
  onClose: () => void;
  onSubmitted: (message: string) => void;
}

export const ProductInquiryModal: React.FC<ProductInquiryModalProps> = ({
  product,
  onClose,
  onSubmitted,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");

  if (!product) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitted(`Quote requested for ${product.name} (${name || "Customer"}).`);
    setName("");
    setPhone("");
    setCity("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
              Product Inquiry
            </span>
            <h3 className="mt-1 text-xl font-bold text-slate-900">{product.name}</h3>
            <p className="text-sm font-semibold text-slate-600">
              ₹{product.price.toLocaleString("en-IN")} (incl. standard check)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Your Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Phone Number</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">City / Area</label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
            />
          </div>

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            Request Best Price &amp; Demo
          </button>
        </form>
      </div>
    </div>
  );
};