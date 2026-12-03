"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircleIcon, PhoneIcon, SparklesIcon, ArrowRightIcon, LockClosedIcon } from "./Icons";

function CountUpStat({ end, decimals = 0, prefix = "", suffix = "", startAnimation }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }

    let rafId;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [end, startAnimation]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-IN");

  return (
    <>
      {prefix}
      {formatted}
      {suffix}
    </>
  );
}

export default function AboutSection({ onOpenApply }) {
  const [showFullStory, setShowFullStory] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeStat, setActiveStat] = useState(0);
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveStat((prev) => (prev + 1) % 4);
      setActiveHighlight((prev) => (prev + 1) % 5);
    }, 2400);
    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

  const stats = [
    { end: 50, suffix: "+", label: "Banking & NBFC Partners", desc: "Top tier public & private lenders" },
    { end: 500, prefix: "₹", suffix: "Cr+", label: "Total Loans Sanctioned", desc: "Across personal, home & business" },
    { end: 50000, suffix: "+", label: "Satisfied Customers", desc: "Smiles delivered nationwide" },
    { end: 99.2, decimals: 1, suffix: "%", label: "Approval Success Rate", desc: "Optimized algorithmic matching" },
  ];

  const highlights = [
    "Algorithmic profile-matching engine for guaranteed lowest interest rates",
    "Direct secure API integrations with India's top 50+ banking institutions",
    "Dedicated personal loan specialist for end-to-end documentation & disbursal",
    "Zero hidden fees, 100% transparent fee disclosure upfront",
    "Digital in-principle sanction letter issued in under 30 minutes",
  ];

  return (
    <section ref={sectionRef} id="about" className="py-10 lg:py-8 lg:py-10 bg-white relative overflow-hidden">
      {/* Decorative subtle ambient glows */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          
          {/* Main Card (Loan Vidhi Brand Blue Gradient) */}
          <div
            className={`lg:col-span-7 bg-gradient-to-br from-[#0060A0] via-[#0068A8] to-[#0080C0] rounded-3xl p-8 sm:p-12 text-white shadow-xl shadow-[#0068A8]/20 relative overflow-hidden flex flex-col justify-between border border-[#0080C0]/40 group/main transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Top glass highlight & animated inner glows */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />
            <div className="absolute -top-12 -right-12 w-72 h-72 bg-white/15 rounded-full blur-3xl pointer-events-none group-hover/main:scale-125 transition-transform duration-700" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-[#FFC000]/15 rounded-full blur-3xl pointer-events-none group-hover/main:scale-125 transition-transform duration-700" />
            
            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-semibold mb-5 border border-white/30 backdrop-blur-md shadow-xs">
                <SparklesIcon className="w-3.5 h-3.5 text-[#FFC000] animate-pulse" />
                <span>About Loan Vidhi</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight mb-4">
                Your Trusted Bridge to <br />
                <span className="text-[#FFC000]">Smarter & Faster Lending</span>
              </h2>

              <p className="text-sky-50 text-base sm:text-lg leading-relaxed mb-4 font-normal">
                Loan Vidhi was founded with a singular purpose: to make financial borrowing transparent, accessible, and completely stress-free. We eliminate the frustration of endless branch visits, paperwork delays, and ambiguous interest charges.
              </p>

              {/* Smooth Expandable Full Story */}
              <div
                className={`grid transition-all duration-300 ease-out ${
                  showFullStory ? "grid-rows-[1fr] opacity-100 mb-6" : "grid-rows-[0fr] opacity-0 mb-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 text-sky-100 text-sm leading-relaxed p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs">
                    <p>
                      Whether you are an entrepreneur looking for working capital, a family purchasing your first home, or an individual addressing an urgent medical requirement, our proprietary engine matches your profile with lenders that provide maximum loan amounts at minimum interest rates.
                    </p>
                    <p>
                      We partner exclusively with RBI-licensed banks and NBFCs, guaranteeing institutional security, data encryption, and complete consumer privacy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key bullet points with animated spotlight & hover nudge */}
              <div className="space-y-2.5 mb-8">
                {highlights.map((item, idx) => {
                  const isActive = activeHighlight === idx;
                  return (
                    <div
                      key={item}
                      onMouseEnter={() => setActiveHighlight(idx)}
                      style={{ transitionDelay: isVisible ? `${idx * 70}ms` : "0ms" }}
                      className={`flex items-start gap-3 px-3 py-2 -mx-3 rounded-xl transition-all duration-300 cursor-default ${
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                      } ${
                        isActive
                          ? "bg-white/15 translate-x-1.5 shadow-2xs"
                          : "hover:bg-white/10 hover:translate-x-1.5"
                      }`}
                    >
                      <CheckCircleIcon
                        className={`w-5 h-5 text-[#FFC000] shrink-0 mt-0.5 transition-transform duration-300 ${
                          isActive ? "scale-115 text-white" : ""
                        }`}
                      />
                      <span className="text-sm sm:text-base text-white font-medium">
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom button controls */}
            <div className="relative pt-6 border-t border-white/25 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => setShowFullStory(!showFullStory)}
                className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs tracking-wider uppercase border border-white/30 shadow-xs hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                {showFullStory ? "Show Less" : "Read Full Story"}
              </button>

              <button
                onClick={() => onOpenApply("Personal Loan")}
                className="group/btn relative overflow-hidden px-6 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0060A0] font-bold text-xs tracking-wider uppercase shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center gap-2"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#0068A8]/15 to-transparent" />
                <span className="relative">Consult Advisor</span>
                <ArrowRightIcon className="relative w-3.5 h-3.5 text-[#0060A0] transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>

              <a
                href="tel:+919876543210"
                className="ml-auto hidden sm:flex items-center gap-2 text-xs font-semibold text-sky-100 hover:text-white transition-colors"
              >
                <PhoneIcon className="w-4 h-4 text-[#FFC000]" />
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>

          {/* Side Numerical Stats & Trust Cards (Crisp Clean Light) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-4 h-full">
              {stats.map((stat, i) => {
                const isActive = activeStat === i;
                return (
                  <div
                    key={stat.label}
                    onMouseEnter={() => setActiveStat(i)}
                    style={{ transitionDelay: isVisible ? `${i * 90}ms` : "0ms" }}
                    className={`bg-slate-50/85 rounded-2xl p-6 border relative overflow-hidden flex flex-col justify-between group cursor-default transition-all duration-500 ease-out ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    } ${
                      isActive
                        ? "bg-white border-[#0068A8]/45 shadow-lg shadow-[#0068A8]/10 -translate-y-1.5"
                        : "border-slate-200/90 shadow-xs hover:bg-white hover:shadow-md hover:border-[#0068A8]/40 hover:-translate-y-1.5"
                    }`}
                  >
                    {/* Top Gradient Accent Bar */}
                    <div
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0068A8] via-[#009045] to-[#DE1E4F] transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    />

                    {/* Soft Corner Glow */}
                    <div
                      className={`pointer-events-none -right-8 -top-8 absolute w-24 h-24 rounded-full bg-[#0080C0]/15 blur-xl transition-opacity duration-300 ${
                        isActive ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                      }`}
                    />

                    <div
                      className={`relative w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300 mb-4 ${
                        isActive
                          ? "bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white scale-110 -rotate-3 ring-4 ring-[#0068A8]/15 shadow-sm"
                          : "bg-[#EBF5FB] text-[#0068A8] group-hover:bg-[#0068A8] group-hover:text-white group-hover:scale-110 group-hover:-rotate-3"
                      }`}
                    >
                      0{i + 1}
                    </div>
                    <div className="relative">
                      <div
                        className={`text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums transition-colors duration-300 ${
                          isActive ? "text-[#0068A8]" : "text-slate-900 group-hover:text-[#0068A8]"
                        }`}
                      >
                        <CountUpStat
                          end={stat.end}
                          decimals={stat.decimals ?? 0}
                          prefix={stat.prefix ?? ""}
                          suffix={stat.suffix ?? ""}
                          startAnimation={isVisible}
                        />
                      </div>
                      <div className="text-sm font-bold text-slate-800 mt-1">
                        {stat.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 leading-snug">
                        {stat.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Quality Guarantee Box */}
            <div
              style={{ transitionDelay: isVisible ? "360ms" : "0ms" }}
              className={`bg-[#EBF8F0] hover:bg-[#E2F5EA] rounded-2xl p-6 text-slate-900 shadow-xs hover:shadow-md hover:border-[#009045]/40 flex items-center gap-4 border border-[#009045]/25 group/ssl transition-all duration-500 ease-out ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <div className="p-3 bg-[#009045]/15 rounded-xl shrink-0 text-[#009045] group-hover/ssl:scale-110 group-hover/ssl:-rotate-3 transition-transform duration-300">
                <LockClosedIcon className="w-7 h-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-sm sm:text-base text-slate-900">Institutional 256-Bit SSL Security</h4>
                  <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse shrink-0" />
                </div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  Bank-grade data encryption compliant with Indian digital lending norms. Your data is never shared without explicit consent.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
