"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { submitInquiry } from "@/lib/api";
import { BRAND, type ServiceItem } from "@/lib/data";

interface ContactSectionProps {
  services: ServiceItem[];
  preselectedService: string;
}

export function ContactSection({
  services,
  preselectedService,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    preselectedService || services[0]?.title || "Website Development"
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    id: number;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccessInfo(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please share at least a brief description of your project (10+ characters).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        service,
        message: message.trim(),
        source: "contact_section",
      });
      setSuccessInfo({
        message: response.message,
        id: response.inquiry.id,
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not send your inquiry right now. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
          <div className="grid lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left Side: Corporate Blue Brand & Contact Details Panel */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A] p-8 text-white sm:p-10 lg:p-12">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-blue-100">
                  Let&apos;s build something brilliant
                </p>
                <h2
                  id="contact-heading"
                  className="mt-4 text-3xl font-black tracking-[-0.04em] sm:text-4xl"
                >
                  Start Your Website, Mobile App, AI or Software Project
                </h2>
                <p className="mt-4 text-sm leading-7 text-blue-100/90">
                  Tell us what you want to launch, improve, or automate. Our
                  team will review your requirements and share a practical
                  roadmap and estimate.
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#2563EB]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                        Phone / Call Us
                      </p>
                      <p className="text-base font-extrabold text-white">
                        {BRAND.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-[#2563EB]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                        Email Us
                      </p>
                      <p className="truncate text-sm font-extrabold text-white sm:text-base">
                        {BRAND.email}
                      </p>
                    </div>
                  </a>

                  <div className="grid grid-cols-2 gap-3 pt-1 text-xs text-blue-100">
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                      <Globe className="h-4 w-4 shrink-0 text-blue-200" />
                      <span className="font-semibold">{BRAND.domain}</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-3">
                      <Clock className="h-4 w-4 shrink-0 text-blue-200" />
                      <span className="font-semibold">Fast 24h Reply</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick-Chat Button */}
              <div className="mt-8 border-t border-white/15 pt-6">
                <a
                  href={BRAND.whatsappPrefilledHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#1D4ED8] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Chat Directly on WhatsApp ({BRAND.phoneDisplay})
                </a>
              </div>
            </div>

            {/* Right Side: Interactive Contact / Quote Form */}
            <div className="bg-white p-8 sm:p-10 lg:p-12">
              <div className="mb-7">
                <p className="section-kicker">Project inquiry</p>
                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#0F172A]">
                  Request a Free Consultation &amp; Quote
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Fill in the details below and our specialists will get back to
                  you promptly.
                </p>
              </div>

              {successInfo && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-extrabold">
                      Inquiry Received (Ref #{successInfo.id})
                    </p>
                    <p className="mt-1 text-xs leading-5 text-emerald-800">
                      {successInfo.message}
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <p className="font-extrabold">Submission Notice</p>
                    <p className="mt-1 text-xs leading-5 text-red-800">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX XXXXXXX"
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0F172A] transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                    >
                      {services.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="General Consultation">
                        General Consultation
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
                  >
                    Project Details *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, or features you need..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A] placeholder:text-slate-400 transition focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-4 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      Send Project Inquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
