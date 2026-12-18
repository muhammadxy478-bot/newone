import React from "react";
import { ArrowRight } from "lucide-react";
import { TRUST_METRICS } from "@/lib/data";

export function MetricsStrip() {
  return (
    <section
      aria-label="Key agency metrics"
      className="border-y border-slate-200/80 bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <p className="section-kicker">Built for results</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-4xl">
              Digital Solutions Engineered for Measurable Results
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[#475569]">
              Every website, mobile app, AI solution, and marketing campaign at
              LumixaTech is planned around real outcomes—stronger search
              visibility, qualified leads, and reliable operational efficiency.
            </p>
            <a
              href="#portfolio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#2563EB] transition hover:text-[#1D4ED8]"
            >
              See examples of our work
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                  metric.featured
                    ? "col-span-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white sm:col-span-4"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div
                  className={
                    metric.featured
                      ? "flex flex-col justify-between gap-2 sm:flex-row sm:items-end"
                      : ""
                  }
                >
                  <div>
                    <p
                      className={`font-display font-black tracking-tight text-[#2563EB] ${
                        metric.featured ? "text-4xl sm:text-5xl" : "text-3xl"
                      }`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0F172A]">
                      {metric.label}
                    </p>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#475569]">
                    {metric.sublabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
