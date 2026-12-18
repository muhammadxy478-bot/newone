"use client";

import React from "react";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Code2,
  Globe,
  Megaphone,
  Palette,
  Search,
  Smartphone,
} from "lucide-react";
import type { ServiceItem } from "@/lib/data";

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: string }) {
  const cls = "h-5 w-5";
  switch (name) {
    case "globe":
      return <Globe className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "brain":
      return <BrainCircuit className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "megaphone":
      return <Megaphone className={cls} />;
    case "search":
      return <Search className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    default:
      return <Globe className={cls} />;
  }
}

export function ServicesSection({
  services,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header matching matechhub.com */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">What we do</p>
            <h2
              id="services-heading"
              className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl"
            >
              Digital services designed for visibility, efficiency and growth.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#475569]">
            Choose focused digital solutions from one experienced team, whether
            you need to attract customers, automate operations with AI, or
            launch a new digital product.
          </p>
        </div>

        {/* 7-Service Symmetrical Grid (Top 3 -> 3-col, Bottom 4 -> 4-col on desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => {
            const desktopSpan =
              index < 3 ? "lg:col-span-4" : "lg:col-span-3";

            return (
              <article
                key={service.id}
                className={`service-card group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 ${desktopSpan}`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#2563EB] transition duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="font-display text-xs font-black tracking-wider text-slate-300 transition group-hover:text-blue-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-black tracking-tight text-[#0F172A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#475569]">
                  {service.short_description}
                </p>

                <ul className="mt-5 flex-1 space-y-2 border-t border-slate-100 pt-4">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-slate-600"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 text-xs font-extrabold text-[#0F172A] transition group-hover:text-[#2563EB]"
                >
                  Request {service.title.toLowerCase()}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
