import React from "react";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[0.85fr_1.15fr] lg:px-10">
        <div>
          <p className="section-kicker">Who we are</p>
          <h2 className="mt-4 text-4xl font-black tracking-[-0.045em] text-[#0F172A] sm:text-5xl">
            Your Full-Stack Technology, AI &amp; Digital Growth Partner.
          </h2>
        </div>

        <div className="md:pt-6">
          <p className="text-lg font-medium leading-8 text-[#0F172A]">
            LumixaTech brings website development, mobile app engineering, AI
            &amp; data science, custom business software, SEO, digital
            marketing, and branding together under one cohesive roof.
          </p>
          <p className="mt-5 text-base leading-7 text-[#475569]">
            Our specialists work as an extension of your team—from discovery and
            UX architecture to engineering, deployment, and continuous growth.
            Every solution is shaped around your customers, commercial targets,
            and long-term scalability.
          </p>
          <p className="mt-4 text-base leading-7 text-[#475569]">
            Whether you are launching a flagship digital product, automating
            operations with AI and custom software, or accelerating inbound
            demand through SEO and paid media, we deliver clean execution
            without agency bloat.
          </p>

          <a
            href="#services"
            className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            Explore our expertise
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
