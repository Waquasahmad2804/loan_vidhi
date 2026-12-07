"use client";

import React from "react";
import { ArrowRightIcon, SparklesIcon, PhoneIcon } from "./Icons";

export default function MidBanner({ onOpenApply }) {
  return (
    <section className="py-8 lg:py-10 bg-gradient-to-r from-[#EBF5FB] via-[#FFF9E6]/60 to-[#FDF0F3]/70 text-slate-900 relative overflow-hidden border-y border-[#0068A8]/15">
      {/* Decorative ambient soft glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#FFC000]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#0080C0]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0068A8]/25 shadow-2xs">
          <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
          Quick & Transparent Lending
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
          BORROWING MADE{" "}
          <span className="bg-gradient-to-r from-[#0068A8] to-[#DE1E4F] bg-clip-text text-transparent">
            EASY WITH LOAN VIDHI
          </span>
        </h2>

        <p className="mt-4 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-normal">
          Compare pre-qualified offers from India's top 50+ lenders in less than 2 minutes. No impact on your credit score for checking your eligibility.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            onClick={() => onOpenApply("General Loan")}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white shadow-md shadow-[#0068A8]/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Apply Online Now</span>
            <ArrowRightIcon className="w-4 h-4 text-white" />
          </button>

          <a
            href="tel:+919934150500"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-300/80 shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <PhoneIcon className="w-4 h-4 text-[#DE1E4F]" />
            <span>Speak to a Loan Advisor</span>
          </a>
        </div>
      </div>
    </section>
  );
}
