"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BRAND, type ServiceItem } from "@/lib/data";
import { Logo } from "./Logo";

interface NavbarProps {
  services: ServiceItem[];
  onOpenQuote: (serviceTitle?: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

export function Navbar({
  services,
  onOpenQuote,
  onSelectService,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const handleNavServiceClick = (title: string) => {
    setMobileOpen(false);
    onSelectService(title);
  };

  return (
    <>
      {/* Top utility strip matching matechhub.com structure in crisp Blue & White Light Theme */}
      <div className="border-b border-slate-200/80 bg-[#F8FAFC] text-[#475569]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-[11px] font-medium lg:px-10">
          <span className="hidden sm:block text-slate-600">{BRAND.tagline}</span>
          <div className="ml-auto flex items-center gap-5">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] transition hover:text-[#2563EB]"
            >
              <Phone className="h-3 w-3 text-[#2563EB]" />
              {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.emailHref}
              className="hidden items-center gap-1.5 font-medium text-slate-600 transition hover:text-[#2563EB] md:inline-flex"
            >
              <Mail className="h-3 w-3 text-[#2563EB]" />
              {BRAND.email}
            </a>
            <a
              href={BRAND.whatsappPrefilledHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 font-bold text-[#1D4ED8] transition hover:bg-blue-100"
            >
              <MessageCircle className="h-3 w-3" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-3.5 lg:px-10"
        >
          <a href="#home" aria-label="LumixaTech home" className="shrink-0">
            <Logo variant="light" />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            <a href="#home" className="header-link">
              Home
            </a>

            {/* Services Mega-Menu Dropdown */}
            <div className="group/services relative py-2">
              <a
                href="#services"
                className="header-link inline-flex items-center gap-1.5"
              >
                Services
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover/services:rotate-180" />
              </a>

              <div className="invisible absolute left-1/2 top-full w-[760px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover/services:visible group-hover/services:translate-y-0 group-hover/services:opacity-100 group-focus-within/services:visible group-focus-within/services:translate-y-0 group-focus-within/services:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
                  <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-6 py-3.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2563EB]">
                      LumixaTech Capabilities
                    </span>
                    <a
                      href="#services"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] hover:text-[#2563EB]"
                    >
                      View all 7 services
                      <ChevronRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-1 p-3">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleNavServiceClick(service.title)}
                        className="group/item flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-left transition hover:bg-blue-50/70"
                      >
                        <div>
                          <p className="text-xs font-extrabold text-[#0F172A] group-hover/item:text-[#2563EB]">
                            <span className="mr-2 text-[#2563EB]/60">
                              {service.number}
                            </span>
                            {service.title}
                          </p>
                          <p className="mt-1 line-clamp-1 text-[11px] text-[#475569]">
                            {service.highlights.slice(0, 2).join(" · ")}
                          </p>
                        </div>
                        <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 transition group-hover/item:translate-x-0.5 group-hover/item:text-[#2563EB]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <a href="#portfolio" className="header-link">
              Portfolio
            </a>
            <a href="#about" className="header-link">
              About
            </a>
            <a href="#process" className="header-link">
              Process
            </a>
            <a href="#contact" className="header-link">
              Contact
            </a>
          </div>

          {/* Right Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="hidden cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 sm:inline-flex"
            >
              Get a Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-slate-200 bg-white text-[#0F172A] transition hover:border-blue-300 hover:text-[#2563EB] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 shadow-xl lg:hidden">
            <div className="flex flex-col space-y-1">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
              >
                Home
              </a>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-1 space-y-1 border-l-2 border-blue-100 pl-4">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleNavServiceClick(service.title)}
                        className="block w-full rounded-lg px-2.5 py-2 text-left text-xs font-semibold text-[#475569] hover:bg-blue-50 hover:text-[#2563EB]"
                      >
                        {service.number}. {service.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#portfolio"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
              >
                Portfolio
              </a>
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
              >
                About
              </a>
              <a
                href="#process"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
              >
                Process
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50 hover:text-[#2563EB]"
              >
                Contact
              </a>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenQuote();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-extrabold text-white shadow-md shadow-blue-600/20 hover:bg-[#1D4ED8]"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={BRAND.whatsappPrefilledHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3 text-sm font-bold text-[#0F172A] hover:border-blue-300 hover:text-[#2563EB]"
              >
                <MessageCircle className="h-4 w-4 text-[#2563EB]" />
                WhatsApp: {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
