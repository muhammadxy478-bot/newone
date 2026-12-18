"use client";

import React, { useEffect, useState } from "react";
import { fetchServices } from "@/lib/api";
import { FALLBACK_SERVICES, type ServiceItem } from "@/lib/data";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { MetricsStrip } from "./MetricsStrip";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { ProcessSection } from "./ProcessSection";
import { QuoteModal } from "./QuoteModal";
import { ServicesSection } from "./ServicesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { WhatsAppButton } from "./WhatsAppButton";

export function HomeClient() {
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [selectedService, setSelectedService] = useState<string>(
    FALLBACK_SERVICES[0].title
  );
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    let active = true;
    fetchServices().then((liveServices) => {
      if (active && liveServices.length > 0) {
        setServices(liveServices);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleOpenQuote = (serviceTitle?: string) => {
    setQuoteService(serviceTitle);
    setQuoteModalOpen(true);
  };

  const handleSelectServiceAndScroll = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar
        services={services}
        onOpenQuote={handleOpenQuote}
        onSelectService={handleSelectServiceAndScroll}
      />

      <main className="overflow-x-hidden">
        <Hero onOpenQuote={handleOpenQuote} />
        <MetricsStrip />
        <AboutSection />
        <ServicesSection
          services={services}
          onSelectService={handleSelectServiceAndScroll}
        />
        <ProcessSection />
        <PortfolioSection onOpenQuote={handleOpenQuote} />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          services={services}
          preselectedService={selectedService}
        />
      </main>

      <Footer
        services={services}
        onSelectService={handleSelectServiceAndScroll}
      />

      <WhatsAppButton />

      <QuoteModal
        open={quoteModalOpen}
        initialService={quoteService}
        services={services}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
