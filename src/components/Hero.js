"use client";

import React, { useState, useEffect } from "react";
import { ZapIcon, PercentageIcon, BanknotesIcon, ShieldCheckIcon, ArrowRightIcon, SparklesIcon, CheckCircleIcon, CalculatorIcon } from "./Icons";

export default function Hero({ onOpenApply }) {
  const [isMounted, setIsMounted] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!isMounted || isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % 4);
    }, 2600);
    return () => clearInterval(timer);
  }, [isMounted, isPaused]);

  const featureCards = [
    {
      title: "Fast & Easy Procedure",
      subtitle: "100% Paperless KYC",
      desc: "Complete digital application in under 2 minutes. Instant digital verification with zero physical branch visits.",
      cardBg: "bg-gradient-to-br from-[#EBF5FB] via-white to-[#E1F0FA] text-slate-900",
      borderGlow: "border-[#0068A8]/20 hover:border-[#0068A8]/45",
      activeShadow: "shadow-xl shadow-[#0068A8]/15 border-[#0068A8]/50",
      topBar: "from-[#0068A8] to-[#0080C0]",
      glowBg: "bg-[#0080C0]/20",
      iconBg: "bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white shadow-md shadow-[#0068A8]/25",
      iconRing: "ring-4 ring-[#0068A8]/15",
      numBadge: "bg-[#EBF5FB] text-[#0068A8] border-[#0068A8]/25",
      dotColor: "bg-[#0068A8]",
      subtitleColor: "text-[#0068A8]",
      statBadge: "bg-[#EBF5FB] text-[#0060A0] border border-[#0068A8]/20",
      arrowColor: "text-[#0068A8]",
      stat: "2 Min Form",
      icon: <ZapIcon className="w-6 h-6" />,
    },
    {
      title: "Reasonable Rates",
      subtitle: "Starting @ 8.40% p.a.",
      desc: "Algorithmically compared across 50+ institutional lenders to lock in the absolute lowest interest rate for your profile.",
      cardBg: "bg-gradient-to-br from-[#EBF8F0] via-white to-[#E2F5EA] text-slate-900",
      borderGlow: "border-[#009045]/20 hover:border-[#009045]/45",
      activeShadow: "shadow-xl shadow-[#009045]/15 border-[#009045]/50",
      topBar: "from-[#009045] to-[#00A854]",
      glowBg: "bg-[#009045]/20",
      iconBg: "bg-gradient-to-br from-[#009045] to-[#00A854] text-white shadow-md shadow-[#009045]/25",
      iconRing: "ring-4 ring-[#009045]/15",
      numBadge: "bg-[#EBF8F0] text-[#009045] border-[#009045]/25",
      dotColor: "bg-[#009045]",
      subtitleColor: "text-[#009045]",
      statBadge: "bg-[#EBF8F0] text-[#007A3A] border border-[#009045]/20",
      arrowColor: "text-[#009045]",
      stat: "Save ₹1.2L Avg",
      icon: <PercentageIcon className="w-6 h-6" />,
    },
    {
      title: "Quick Disbursal",
      subtitle: "Funds in 24-48 Hours",
      desc: "Direct automated transfer into your verified bank account immediately following digital agreement sign-off.",
      cardBg: "bg-gradient-to-br from-[#FFF9E6] via-white to-[#FFF2CC] text-slate-900",
      borderGlow: "border-[#F7B900]/30 hover:border-[#F7B900]/60",
      activeShadow: "shadow-xl shadow-[#F7B900]/20 border-[#F7B900]/65",
      topBar: "from-[#FFC000] to-[#E5A000]",
      glowBg: "bg-[#FFC000]/25",
      iconBg: "bg-gradient-to-br from-[#FFC000] to-[#E5A000] text-white shadow-md shadow-[#E5A000]/25",
      iconRing: "ring-4 ring-[#FFC000]/25",
      numBadge: "bg-[#FFF9E6] text-[#B37D00] border-[#F7B900]/35",
      dotColor: "bg-[#E5A000]",
      subtitleColor: "text-[#B37D00]",
      statBadge: "bg-[#FFF9E6] text-[#9A6B00] border border-[#F7B900]/30",
      arrowColor: "text-[#B37D00]",
      stat: "Same-Day Sanction",
      icon: <BanknotesIcon className="w-6 h-6" />,
    },
    {
      title: "100% Transparent",
      subtitle: "Zero Hidden Costs",
      desc: "Crystal-clear repayment schedules, no unannounced deductions, and a dedicated loan specialist assigned to your file.",
      cardBg: "bg-gradient-to-br from-[#FDF0F3] via-white to-[#FCE4EA] text-slate-900",
      borderGlow: "border-[#DE1E4F]/20 hover:border-[#DE1E4F]/45",
      activeShadow: "shadow-xl shadow-[#DE1E4F]/15 border-[#DE1E4F]/50",
      topBar: "from-[#DE1E4F] to-[#E02050]",
      glowBg: "bg-[#DE1E4F]/20",
      iconBg: "bg-gradient-to-br from-[#DE1E4F] to-[#C01843] text-white shadow-md shadow-[#DE1E4F]/25",
      iconRing: "ring-4 ring-[#DE1E4F]/15",
      numBadge: "bg-[#FDF0F3] text-[#DE1E4F] border-[#DE1E4F]/25",
      dotColor: "bg-[#DE1E4F]",
      subtitleColor: "text-[#DE1E4F]",
      statBadge: "bg-[#FDF0F3] text-[#B8153E] border border-[#DE1E4F]/20",
      arrowColor: "text-[#DE1E4F]",
      stat: "0% Advance Fees",
      icon: <ShieldCheckIcon className="w-6 h-6" />,
    },
  ];

  return (
    <section id="hero" className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden bg-gradient-to-b from-sky-50/70 via-[#f8fbff] to-slate-50 text-slate-900">
      {/* Background Luminous Light Blur Orbs (Subtle, Light & Modern) */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[500px] bg-sky-200/45 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[550px] h-[500px] bg-teal-200/40 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[450px] bg-indigo-100/55 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[450px] h-[400px] bg-amber-100/50 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[260px] bg-white/80 rounded-full blur-[90px] pointer-events-none" />

      {/* Subtle micro dot grid for delicate light refraction */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:26px_26px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Top Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
          
          {/* Subtle Live Market Ticker Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 border border-[#0068A8]/20 text-slate-700 text-xs font-semibold mb-6 shadow-xs backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
            <span className="text-[#0068A8] font-bold tracking-wide">UPDATED:</span>
            <span>Home Loans @ 8.40% • Personal Loans @ 10.25% • 0% Advance Fees</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
            MAKE YOUR DREAMS COME TRUE WITH{" "}
            <span className="bg-gradient-to-r from-[#0068A8] via-[#0080C0] to-[#DE1E4F] bg-clip-text text-transparent">
              LOAN VIDHI
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Borrowing made simple, transparent, and fast. Compare pre-qualified offers from 50+ leading banks & NBFCs with instant in-principle sanction and zero paperwork friction.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onOpenApply("Personal Loan")}
              className="group relative overflow-hidden w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] shadow-md shadow-[#0068A8]/25 hover:shadow-lg hover:shadow-[#0068A8]/35 ring-1 ring-white/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <span className="relative">Apply For Loan</span>
              <ArrowRightIcon className="relative w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="#eligibility"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-800 bg-white hover:bg-slate-50 border border-slate-200/90 shadow-xs hover:shadow-sm hover:-translate-y-0.5 backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2"
            >
              <SparklesIcon className="w-4 h-4 text-[#DE1E4F]" />
              <span>Check Eligibility In 2 Mins</span>
            </a>

            <a
              href="#emi-calculator"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-[#0068A8] hover:text-[#005082] bg-[#EBF5FB] hover:bg-[#DCEEFB] border border-[#0068A8]/20 shadow-xs hover:shadow-sm hover:-translate-y-0.5 backdrop-blur-md transition-all duration-200 flex items-center justify-center gap-2"
            >
              <CalculatorIcon className="w-4 h-4 text-[#0068A8]" />
              <span>Calculate EMI</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-10 pt-8 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#009045]" />
              <span>Instant Digital In-Principle Sanction</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#0068A8]" />
              <span>Zero Impact On Credit Score For Quote</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#DE1E4F]" />
              <span>50+ Partner Banks & NBFCs</span>
            </div>
          </div>
        </div>

        {/* 4 Signature Feature Cards (Vibrant Modern Colors with Floating Depth & Spotlight) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {featureCards.map((card, idx) => {
            const isActive = activeCard === idx;
            return (
              <div
                key={card.title}
                onMouseEnter={() => setActiveCard(idx)}
                style={{ transitionDelay: isMounted ? `${idx * 85}ms` : "0ms" }}
                className={`${card.cardBg} rounded-2xl p-6 transition-all duration-500 ease-out flex flex-col justify-between relative overflow-hidden group border cursor-default ${
                  isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } ${
                  isActive
                    ? `-translate-y-2 ${card.activeShadow}`
                    : `shadow-sm hover:shadow-xl hover:-translate-y-2 ${card.borderGlow}`
                }`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.topBar} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Sweeping Sheen Highlight */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-transform duration-700 ${
                    isActive
                      ? "translate-x-full"
                      : "-translate-x-full group-hover:translate-x-full"
                  }`}
                />

                {/* Decorative inner glow */}
                <div
                  className={`absolute -right-6 -top-6 w-32 h-32 rounded-full blur-2xl transition-all duration-500 pointer-events-none ${card.glowBg} ${
                    isActive
                      ? "opacity-95 scale-125"
                      : "opacity-35 group-hover:opacity-95 group-hover:scale-125"
                  }`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`p-3 rounded-xl ${card.iconBg} transition-all duration-300 ${
                        isActive
                          ? `scale-110 -rotate-6 ${card.iconRing}`
                          : `group-hover:scale-110 group-hover:-rotate-6`
                      }`}
                    >
                      {card.icon}
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${card.numBadge}`}>
                      {isActive && <span className={`w-1.5 h-1.5 rounded-full ${card.dotColor} live-pulse`} />}
                      <span>0{idx + 1}</span>
                    </span>
                  </div>

                  <div className={`text-[11px] font-bold uppercase tracking-wider ${card.subtitleColor} mb-1.5`}>
                    {card.subtitle}
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-slate-900 mb-2.5 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>

                <div className="relative mt-6 pt-3.5 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold">
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] tracking-wide uppercase font-bold ${card.statBadge}`}>
                    {card.stat}
                  </span>
                  <span
                    className={`font-bold transition-transform duration-300 ${card.arrowColor} ${
                      isActive ? "translate-x-1.5" : "group-hover:translate-x-1.5"
                    }`}
                  >
                    →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
