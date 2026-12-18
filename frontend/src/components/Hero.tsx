"use client";

import React from "react";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface HeroProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

const CHART_BARS = [
  { height: 34, active: false },
  { height: 48, active: false },
  { height: 42, active: false },
  { height: 64, active: false },
  { height: 56, active: false },
  { height: 76, active: false },
  { height: 68, active: false },
  { height: 94, active: true },
  { height: 84, active: true },
];

export function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section id="home" className="hero-grid relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-14 md:grid-cols-2 lg:px-10 lg:pb-28 lg:pt-20">
        {/* Left Content Column */}
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1D4ED8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
            LumixaTech · Digital Engineering &amp; Growth Agency
          </div>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.04] tracking-[-0.05em] text-[#0F172A] sm:text-5xl lg:text-[56px]">
            Digital Solutions, Software, AI &amp;{" "}
            <span className="text-[#2563EB]">Web Agency</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#475569]">
            <strong className="font-bold text-[#0F172A]">LumixaTech</strong>{" "}
            delivers high-performing{" "}
            <a
              href="#services"
              className="font-bold text-[#2563EB] underline decoration-blue-300 underline-offset-4 transition hover:text-[#1D4ED8]"
            >
              website development
            </a>
            , mobile apps, AI &amp; data science solutions, custom business
            software, SEO, digital marketing, and branding to help modern
            businesses grow faster.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-blue-600/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-[#0F172A] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:text-[#2563EB]"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#475569]">
            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#1D4ED8]">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
              250+ projects delivered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
              7 core digital capabilities
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-blue-500" />
              AI, Web &amp; Mobile specialists
            </span>
          </div>
        </div>

        {/* Right Visual Column — Modeled on matechhub.com angled browser + mobile mockup + floating badge */}
        <div className="relative min-h-[440px] sm:min-h-[480px]">
          <div className="relative z-10 pt-4 sm:pt-8">
            <div className="relative mx-auto min-h-[400px] w-full max-w-[580px] lg:ml-auto">
              {/* Soft Blue Ambient Halo */}
              <div
                aria-hidden="true"
                className="absolute left-[8%] top-[4%] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl"
              />

              {/* Main Angled Browser Dashboard Card */}
              <div className="absolute right-0 top-6 w-[92%] rotate-[-2deg] rounded-[26px] border border-slate-200/90 bg-white/90 p-2.5 shadow-2xl shadow-slate-900/10 backdrop-blur-sm sm:w-[90%] sm:p-3">
                <div className="overflow-hidden rounded-[18px] border border-slate-100 bg-[#F8FAFC]">
                  {/* Browser Chrome */}
                  <div className="flex h-10 items-center gap-1.5 border-b border-slate-100 bg-white px-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
                    <span className="ml-3 flex-1 truncate rounded-full bg-slate-100 px-3 py-1 text-[10px] font-semibold text-slate-500">
                      lumixatech.com/growth-dashboard
                    </span>
                  </div>

                  {/* Dashboard Body */}
                  <div className="grid min-h-[295px] grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr]">
                    {/* Left Mini Sidebar */}
                    <div className="bg-[#1E3A8A] p-3.5 sm:p-4">
                      <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#2563EB] text-white shadow-sm">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div className="mt-7 space-y-3.5">
                        <div className="h-1.5 w-full rounded-full bg-white/80" />
                        <div className="h-1.5 w-4/5 rounded-full bg-white/25" />
                        <div className="h-1.5 w-full rounded-full bg-white/25" />
                        <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
                        <div className="h-1.5 w-4/5 rounded-full bg-white/25" />
                      </div>
                    </div>

                    {/* Right Analytics Area */}
                    <div className="p-5 sm:p-7">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#2563EB]">
                            Growth dashboard
                          </p>
                          <p className="mt-1.5 font-display text-xl font-black tracking-tight text-[#0F172A] sm:text-2xl">
                            Build. Launch. Grow.
                          </p>
                        </div>
                        <span className="shrink-0 rounded-lg bg-[#2563EB] px-2.5 py-1.5 text-[9px] font-extrabold text-white shadow-sm">
                          Live project
                        </span>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                            Growth
                          </p>
                          <div className="mt-1 flex items-center gap-1.5">
                            <p className="text-base font-black text-[#0F172A]">
                              3.6x
                            </p>
                            <TrendingUp className="h-3.5 w-3.5 text-[#2563EB]" />
                          </div>
                        </div>
                        <div className="rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
                          <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                            Performance
                          </p>
                          <p className="mt-1 text-base font-black text-[#2563EB]">
                            99 / 100
                          </p>
                        </div>
                      </div>

                      {/* Rising Bar Chart */}
                      <div className="mt-6 flex h-24 items-end gap-2">
                        {CHART_BARS.map((bar, index) => (
                          <span
                            key={index}
                            className={`flex-1 rounded-t-md transition-all ${
                              bar.active ? "bg-[#2563EB]" : "bg-blue-200/85"
                            }`}
                            style={{ height: `${bar.height}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom-Left Overlapping Mobile Device Frame */}
              <div className="float-slow absolute bottom-1 left-0 z-10 w-[42%] max-w-[215px] rounded-[22px] border-[6px] border-[#0F172A] bg-white p-2.5 shadow-2xl shadow-slate-900/15">
                <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                  <div className="flex items-center justify-between">
                    <div className="h-6 w-6 rounded-lg bg-[#2563EB]" />
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[8px] font-extrabold text-[#1D4ED8]">
                      AI Ready
                    </span>
                  </div>
                  <div className="mt-4 h-2.5 w-3/4 rounded bg-[#0F172A]" />
                  <div className="mt-2 h-1.5 w-full rounded bg-slate-200" />
                  <div className="mt-1.5 h-1.5 w-4/5 rounded bg-slate-200" />
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="h-14 rounded-lg bg-blue-100/80 p-2">
                      <div className="h-1.5 w-8 rounded bg-[#2563EB]/60" />
                      <div className="mt-3 h-3 w-10 rounded bg-[#2563EB]" />
                    </div>
                    <div className="h-14 rounded-lg border border-slate-200 bg-white p-2">
                      <div className="h-1.5 w-8 rounded bg-slate-300" />
                      <div className="mt-3 h-3 w-10 rounded bg-slate-800" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom-Right Floating Badge */}
              <div className="absolute bottom-3 right-0 z-20 rounded-2xl border border-blue-100 bg-white/95 px-4 py-3.5 shadow-xl shadow-slate-900/10 backdrop-blur">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F172A]">
                  <span className="grid h-6 w-6 place-items-center rounded-lg bg-blue-50 text-[#2563EB]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                  </span>
                  Secure &amp; scalable
                </div>
                <p className="mt-1.5 text-[10px] font-semibold text-[#475569]">
                  Built for every device
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
