import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function Logo({ variant = "light", className = "" }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl shadow-sm ${
          isDark
            ? "bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] shadow-blue-500/25"
            : "bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] shadow-blue-600/25"
        }`}
        aria-hidden="true"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.5 5.5V16.5C6.5 17.6046 7.39543 18.5 8.5 18.5H17.5"
            stroke="white"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 5.5L17.5 11.5M17.5 5.5L11.5 11.5"
            stroke="#93C5FD"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="18.5" r="1.8" fill="white" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-black tracking-[-0.04em] ${
            isDark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          Lumixa<span className={isDark ? "text-[#60A5FA]" : "text-[#2563EB]"}>Tech</span>
        </span>
        <span
          className={`mt-0.5 text-[9px] font-bold uppercase tracking-[0.2em] ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Digital Solutions
        </span>
      </span>
    </span>
  );
}
