import React from "react";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from "@/lib/data";

export function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Header matching matechhub.com */}
        <div className="text-center">
          <p className="section-kicker">Our process</p>
          <h2
            id="process-heading"
            className="mx-auto mt-4 max-w-3xl text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl"
          >
            Our Website, Software, AI &amp; Mobile Development Process
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#475569]">
            A clear, disciplined process keeps every project transparent and
            aligned with your business goals—from initial strategy through
            design, engineering, testing, and post-launch optimization.
          </p>
        </div>

        {/* 4-Step Delivery Grid */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="service-card rounded-2xl border border-slate-200 bg-white p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 font-display text-xs font-black text-[#2563EB]">
                {step.number}
              </span>
              <h3 className="mt-7 text-lg font-black leading-snug tracking-tight text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#475569]">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        {/* Why Choose Us Light Feature Strip */}
        <div className="mt-12 rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker">Why choose LumixaTech</p>
              <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0F172A]">
                Built for reliability, speed, and measurable ROI.
              </h3>
            </div>
            <p className="max-w-md text-xs leading-5 text-[#475569]">
              Every engagement follows strict engineering standards, clear
              timelines, and direct communication with the people building your
              product.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <div>
                  <h4 className="text-sm font-extrabold text-[#0F172A]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                    {item.description}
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
