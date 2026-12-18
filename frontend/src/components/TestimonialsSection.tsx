import React from "react";
import { ArrowRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Client reviews</p>
            <h2
              id="reviews-heading"
              className="mt-4 max-w-2xl text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl"
            >
              What our clients say about working with us.
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            Start your own success story
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.author}
              className="service-card flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-wide text-[#2563EB]">
                  {review.serviceTag}
                </span>
                <span
                  className="flex items-center gap-0.5 text-[#2563EB]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]"
                    />
                  ))}
                </span>
              </div>

              <blockquote className="mt-4 flex-1 text-sm leading-6 text-[#475569]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-sm font-black text-[#0F172A]">
                  {review.author}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  {review.role}, {review.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
