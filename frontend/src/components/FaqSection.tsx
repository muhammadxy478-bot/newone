import React from "react";
import { FAQ_ITEMS } from "@/lib/data";

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="border-t border-slate-200/80 bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <p className="section-kicker">Questions, answered</p>
          <h2
            id="faq-heading"
            className="mt-4 text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl"
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition open:border-blue-200 open:shadow-lg open:shadow-slate-900/5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-display text-base font-extrabold text-[#0F172A] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-lg font-bold text-slate-500 transition group-open:rotate-45 group-open:bg-[#2563EB] group-open:text-white">
                  +
                </span>
              </summary>
              <p className="mt-5 max-w-3xl border-t border-slate-100 pt-5 text-sm leading-7 text-[#475569]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
