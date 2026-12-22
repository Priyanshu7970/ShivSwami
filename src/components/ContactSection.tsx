import React, { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";

interface ContactSectionProps {
  preselectedService?: string;
  onBookingSuccess: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService = "RO Repair & Servicing",
  onBookingSuccess,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(preselectedService);
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onBookingSuccess(`Service request logged for ${name || "Customer"} (${service}).`);
    setName("");
    setPhone("");
    setAddress("");
    setNotes("");
  };

  return (
    <section id="contact" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-600">
            Get In Touch
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            Book Sales, Repair or Softener Visit
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Share your requirement and a technician will confirm your visit slot quickly.
          </p>

          <div className="mt-8 space-y-4 text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 text-sky-600" />
              <div>
                <div className="font-semibold text-slate-900">Phone / WhatsApp</div>
                <div>+91 98765 43210</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-sky-600" />
              <div>
                <div className="font-semibold text-slate-900">Email</div>
                <div>support@shivswamiropurifier.in</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-sky-600" />
              <div>
                <div className="font-semibold text-slate-900">Service Coverage</div>
                <div>Residential &amp; Commercial Doorstep Support</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-sky-600" />
              <div>
                <div className="font-semibold text-slate-900">Working Hours</div>
                <div>Mon – Sun: 8:00 AM – 8:30 PM</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
          >
            {submitted && (
              <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Request submitted! Our team will call you shortly.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
                />
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Service Type</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
                >
                  <option value="RO Sales & Installation">RO Sales &amp; Installation</option>
                  <option value="RO Repair & Servicing">RO Repair &amp; Servicing</option>
                  <option value="Water Softener Setup">Water Softener Setup</option>
                  <option value="AMC Plan Enrollment">AMC Plan Enrollment</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700">Area / Locality</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street, landmark, city"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-slate-700">Issue or Model Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., low water flow, need 1000L softener quote, filter due..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-sky-600"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
            >
              <CheckCircle2 className="h-4 w-4" />
              Confirm Booking Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};