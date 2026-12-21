import  { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProductsSection } from "./components/ProductsSection";
import { AmcPlansSection } from "./components/AmcPlansSection";
import { TdsCheckerSection } from "./components/TdsCheckerSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ProductInquiryModal } from "./components/ProductInquiryModal";
import type { AmcPlan, Product } from "./types";

export function App() {
  const [selectedService, setSelectedService] = useState<string>("RO Repair & Servicing");
  const [inquiryProduct, setInquiryProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#0284c7"/><path d="M32 14C32 14 18 30 18 40c0 7.7 6.3 14 14 14s14-6.3 14-14C46 30 32 14 32 14z" fill="#fff"/></svg>`;
    const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = url;
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 4000);
  };

  const scrollToContact = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectPlan = (plan: AmcPlan) => {
    scrollToContact(`AMC Plan Enrollment (${plan.name} - ₹${plan.price})`);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar onBookService={() => scrollToContact("RO Repair & Servicing")} />

      <main>
        <HeroSection onBookService={() => scrollToContact("RO Repair & Servicing")} />
        <ServicesSection onSelectService={scrollToContact} />
        <ProductsSection onInquireProduct={(product) => setInquiryProduct(product)} />
        <AmcPlansSection onSelectPlan={handleSelectPlan} />
        <TdsCheckerSection onBookWithTds={scrollToContact} />
        <TestimonialsSection />
        <ContactSection
          preselectedService={selectedService}
          onBookingSuccess={showToast}
        />
      </main>

      <Footer />

      <ProductInquiryModal
        product={inquiryProduct}
        onClose={() => setInquiryProduct(null)}
        onSubmitted={showToast}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;