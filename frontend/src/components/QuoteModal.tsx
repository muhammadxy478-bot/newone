"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { submitInquiry } from "@/lib/api";
import type { ServiceItem } from "@/lib/data";

interface QuoteModalProps {
  open: boolean;
  initialService?: string;
  services: ServiceItem[];
  onClose: () => void;
}

export function QuoteModal({
  open,
  initialService,
  services,
  onClose,
}: QuoteModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    initialService || services[0]?.title || "Website Development"
  );
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    id: number;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setError(null);
      setSuccessInfo(null);
      if (initialService) {
        const needle = initialService.toLowerCase();
        const matched = services.find(
          (s) =>
            s.title.toLowerCase().includes(needle) ||
            needle.includes(s.title.toLowerCase())
        );
        setService(
          matched ? matched.title : services[0]?.title || "Website Development"
        );
      }
    }
  }, [open, initialService, services]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessInfo(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please describe your project requirements (10+ characters).");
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
        source: "quote_modal",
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
          : "Unable to send your quote request right now."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote modal"
          className="absolute right-5 top-5 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-blue-50 hover:text-[#2563EB]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="section-kicker">Free project estimate</p>
        <h2
          id="quote-modal-title"
          className="mt-2 pr-8 text-2xl font-black tracking-tight text-[#0F172A]"
        >
          Get a Quote from LumixaTech
        </h2>
        <p className="mt-1.5 text-sm text-[#475569]">
          Share your project scope and receive a tailored plan &amp; pricing
          estimate within 24 hours.
        </p>

        {successInfo && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-extrabold">
                Quote Request Saved (Ref #{successInfo.id})
              </p>
              <p className="mt-1 text-xs leading-5 text-emerald-800">
                {successInfo.message}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <p className="text-xs leading-5 font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-name"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
              >
                Name *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
              >
                Phone *
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX XXXXXXX"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-email"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
            >
              Email *
            </label>
            <input
              id="modal-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div>
            <label
              htmlFor="modal-service"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
            >
              Service *
            </label>
            <select
              id="modal-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-medium text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              {services.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
              <option value="General Consultation">General Consultation</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="modal-message"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-[#0F172A]"
            >
              Project Brief *
            </label>
            <textarea
              id="modal-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your project goals and desired timeline..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting Quote...
              </>
            ) : (
              <>
                Submit Quote Request
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
