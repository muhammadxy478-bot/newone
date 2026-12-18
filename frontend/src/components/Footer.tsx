import React from "react";
import { Globe, Mail, MessageCircle, Phone } from "lucide-react";
import { BRAND, type ServiceItem } from "@/lib/data";
import { Logo } from "./Logo";

interface FooterProps {
  services: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ services, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.95fr_0.95fr] lg:px-10">
        {/* Brand Column */}
        <div>
          <a href="#home" aria-label="LumixaTech home">
            <Logo variant="dark" />
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
            Strategy, engineering, AI, and design for ambitious businesses ready
            to build what&apos;s next.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href={BRAND.whatsappPrefilledHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-white transition hover:border-[#60A5FA]/50 hover:bg-[#2563EB]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
            <a
              href={BRAND.emailHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-bold text-white transition hover:border-[#60A5FA]/50 hover:bg-[#2563EB]"
            >
              <Mail className="h-3.5 w-3.5" />
              Email Us
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
            Navigate
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href="#home" className="transition hover:text-[#60A5FA]">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="transition hover:text-[#60A5FA]">
                About Us
              </a>
            </li>
            <li>
              <a href="#services" className="transition hover:text-[#60A5FA]">
                Services
              </a>
            </li>
            <li>
              <a href="#process" className="transition hover:text-[#60A5FA]">
                Our Process
              </a>
            </li>
            <li>
              <a href="#portfolio" className="transition hover:text-[#60A5FA]">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#reviews" className="transition hover:text-[#60A5FA]">
                Client Reviews
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-[#60A5FA]">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services Links Column */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="cursor-pointer text-left transition hover:text-[#60A5FA]"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details Column */}
        <div>
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
            Contact
          </h3>
          <div className="mt-5 space-y-3.5 text-sm">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-2.5 transition hover:text-[#60A5FA]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
            <a
              href={BRAND.emailHref}
              className="flex items-center gap-2.5 break-all transition hover:text-[#60A5FA]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{BRAND.email}</span>
            </a>
            <a
              href={`https://${BRAND.domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 transition hover:text-[#60A5FA]"
            >
              <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>{BRAND.domain}</span>
            </a>
            <a
              href={BRAND.whatsappPrefilledHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-xs font-extrabold text-[#60A5FA] transition hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Start WhatsApp Chat &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-5 text-[11px] text-slate-400 sm:flex-row lg:px-10">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <span>{BRAND.domain} &mdash; Designed for ambitious businesses.</span>
        </div>
      </div>
    </footer>
  );
}
