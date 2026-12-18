"use client";

import React, { useState } from "react";
import { ArrowUpRight, BarChart3, Cpu, Layers, ShoppingBag, Smartphone } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/lib/data";

interface PortfolioSectionProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

const FILTER_CATEGORIES = [
  "All",
  "Website Development",
  "AI & Data Science",
  "Custom Software",
  "Mobile App",
  "SEO & Digital Marketing",
];

function ProjectPreviewVisual({
  theme,
}: {
  theme: PortfolioProject["previewTheme"];
}) {
  if (theme === "commerce") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-blue-50 via-white to-slate-50 p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#1D4ED8] shadow-xs ring-1 ring-blue-100">
            <ShoppingBag className="h-3 w-3" />
            Storefront v3
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            +184% CVR
          </span>
        </div>
        <div className="my-3 grid grid-cols-3 gap-2.5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-xs"
            >
              <div
                className={`h-14 rounded-lg ${
                  item === 2
                    ? "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8]"
                    : "bg-blue-100/70"
                }`}
              />
              <div className="mt-2 h-2 w-3/4 rounded bg-slate-800/80" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded bg-blue-200" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-white px-3 py-2 text-[10px] font-bold text-slate-600">
          <span>Checkout speed: 0.8s</span>
          <span className="text-[#2563EB]">Live Store</span>
        </div>
      </div>
    );
  }

  if (theme === "ai") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-50 via-blue-50/70 to-white p-5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-2.5 py-1 text-[10px] font-bold text-white">
            <Cpu className="h-3 w-3" />
            AI Forecast Engine
          </span>
          <span className="text-[10px] font-bold text-[#1D4ED8]">96.4% Accuracy</span>
        </div>
        <div className="my-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <div className="flex items-end gap-1.5 h-20">
            {[28, 42, 38, 55, 62, 58, 76, 88, 95].map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t ${
                  i >= 6 ? "bg-[#2563EB]" : "bg-blue-100"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-3 flex justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400">
            <span>Demand Pipeline</span>
            <span className="text-[#2563EB]">Automated Triage Active</span>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "erp") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-[#F8FAFC] to-blue-50/60 p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#0F172A]">
            <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
            CareBridge ERP
          </span>
          <span className="rounded bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-[#2563EB]">
            14 Branches
          </span>
        </div>
        <div className="mt-3 space-y-2">
          {["OPD Live Queue", "Billing & Invoicing", "Pharmacy Inventory"].map(
            (row, idx) => (
              <div
                key={row}
                className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-[10px]"
              >
                <span className="font-bold text-slate-700">{row}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                    idx === 0
                      ? "bg-blue-50 text-[#2563EB]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  Synced
                </span>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (theme === "mobile") {
    return (
      <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-blue-50/80 via-white to-slate-50 p-4">
        <div className="w-28 rounded-2xl border-4 border-[#0F172A] bg-white p-2.5 shadow-md">
          <div className="flex items-center justify-between">
            <span className="h-4 w-4 rounded bg-[#2563EB]" />
            <Smartphone className="h-3 w-3 text-slate-400" />
          </div>
          <div className="mt-3 rounded-lg bg-[#2563EB] p-2 text-white">
            <p className="text-[7px] uppercase opacity-80">Balance</p>
            <p className="text-[11px] font-black">$48,920</p>
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-full rounded bg-slate-200" />
            <div className="h-1.5 w-2/3 rounded bg-slate-200" />
          </div>
        </div>
        <div className="space-y-2">
          <span className="inline-block rounded-lg bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#0F172A] shadow-xs ring-1 ring-slate-200">
            iOS &amp; Android
          </span>
          <p className="text-xs font-black text-[#2563EB]">4.9★ Rating</p>
          <p className="text-[10px] text-slate-500">Biometric Auth</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-white via-blue-50/50 to-slate-50 p-4">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#1D4ED8]">
          <BarChart3 className="h-3.5 w-3.5" />
          Search Visibility
        </span>
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[9px] font-extrabold text-[#1D4ED8]">
          4.2x Traffic
        </span>
      </div>
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xs">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-700">
          <span>Top-3 Keywords</span>
          <span className="text-[#2563EB]">+312%</span>
        </div>
        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[86%] rounded-full bg-[#2563EB]" />
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] font-bold text-slate-700">
          <span>Core Web Vitals</span>
          <span className="text-emerald-600">Passed</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[96%] rounded-full bg-emerald-500" />
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onOpenQuote }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const visibleProjects =
    activeFilter === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-heading"
      className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header matching matechhub.com */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Our work</p>
            <h2
              id="portfolio-heading"
              className="mt-4 max-w-2xl text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl"
            >
              Featured digital products built for real growth.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-extrabold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            Request a case study walkthrough
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Category Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "bg-[#2563EB] text-white shadow-sm shadow-blue-600/20"
                    : "border border-slate-200 bg-white text-[#475569] hover:border-blue-300 hover:text-[#2563EB]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Bento Showcase Grid matching matechhub.com (lg:grid-cols-6) */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {visibleProjects.map((project, index) => {
            const colSpan =
              activeFilter === "All"
                ? index < 2
                  ? "lg:col-span-3"
                  : "lg:col-span-2"
                : "lg:col-span-3";

            return (
              <article
                key={project.id}
                className={`service-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-900/5 ${colSpan}`}
              >
                {/* Browser Frame Header */}
                <div
                  className="flex h-8 items-center gap-1.5 border-b border-slate-200 bg-[#F8FAFC] px-3"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-red-300" />
                  <span className="h-2 w-2 rounded-full bg-amber-300" />
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  <span className="ml-2.5 truncate rounded-full bg-white px-3 py-0.5 text-[10px] font-semibold text-slate-400 ring-1 ring-slate-200/70">
                    {project.domain}
                  </span>
                </div>

                {/* UI Preview Stage */}
                <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-slate-50">
                  <div className="h-full w-full transition duration-500 group-hover:scale-[1.02]">
                    <ProjectPreviewVisual theme={project.previewTheme} />
                  </div>
                </div>

                {/* Project Copy */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#1D4ED8]">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#2563EB]">
                      {project.metric}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-black tracking-tight text-[#0F172A]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-slate-400">
                    {project.client}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#475569]">
                    {project.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenQuote(project.category)}
                    className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-extrabold text-[#0F172A] transition group-hover:text-[#2563EB]"
                  >
                    Build something similar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
