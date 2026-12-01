"use client";

import React, { useState, useEffect, useRef } from "react";
import { ShieldCheckIcon, ZapIcon, BanknotesIcon, UsersIcon, PercentageIcon, ArrowRightIcon, SparklesIcon } from "./Icons";

export default function WhyChooseUs({ onOpenApply }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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
      { threshold: 0.1 }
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
      setActiveIndex((prev) => (prev + 1) % 5);
    }, 2600);
    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

  const points = [
    {
      num: "01",
      badge: "Best Rate Guarantee",
      title: "Lowest Interest Rates Starting at 8.40% p.a.",
      desc: "We negotiate directly with our 50+ banking partners to unlock exclusive low-interest rates and processing fee waivers for you.",
      icon: <PercentageIcon className="w-5 h-5 text-white" />,
      color: "from-[#0068A8] to-[#0080C0]",
      topBar: "from-[#0068A8] to-[#0080C0]",
      glowBg: "bg-[#0080C0]/20",
      activeBorder: "border-[#0068A8]/45 shadow-xl shadow-[#0068A8]/12",
      activeRing: "ring-4 ring-[#0068A8]/15",
    },
    {
      num: "02",
      badge: "Paperless KYC",
      title: "Instant Digital Verification & Fast Sanction",
      desc: "Complete your KYC using Aadhaar and PAN digitally. No endless photocopies, no branch visits, and zero queue waiting.",
      icon: <ZapIcon className="w-5 h-5 text-white" />,
      color: "from-[#009045] to-[#00A854]",
      topBar: "from-[#009045] to-[#00A854]",
      glowBg: "bg-[#009045]/20",
      activeBorder: "border-[#009045]/45 shadow-xl shadow-[#009045]/12",
      activeRing: "ring-4 ring-[#009045]/15",
    },
    {
      num: "03",
      badge: "50+ Lenders",
      title: "Wide Network of Leading Banks & NBFCs",
      desc: "Compare offers side-by-side from HDFC, SBI, ICICI, Axis, Kotak, Bajaj Finserv, and 45+ other verified financial institutions.",
      icon: <BanknotesIcon className="w-5 h-5 text-white" />,
      color: "from-[#FFC000] to-[#E5A000]",
      topBar: "from-[#FFC000] to-[#E5A000]",
      glowBg: "bg-[#FFC000]/25",
      activeBorder: "border-[#F7B900]/60 shadow-xl shadow-[#F7B900]/15",
      activeRing: "ring-4 ring-[#FFC000]/25",
    },
    {
      num: "04",
      badge: "Zero Hidden Fees",
      title: "100% Transparent Process With No Surprises",
      desc: "Every single charge, EMI breakdown, processing fee, and foreclosure rule is presented clearly upfront. Zero advance charges.",
      icon: <ShieldCheckIcon className="w-5 h-5 text-white" />,
      color: "from-[#DE1E4F] to-[#C01843]",
      topBar: "from-[#DE1E4F] to-[#E02050]",
      glowBg: "bg-[#DE1E4F]/20",
      activeBorder: "border-[#DE1E4F]/45 shadow-xl shadow-[#DE1E4F]/12",
      activeRing: "ring-4 ring-[#DE1E4F]/15",
    },
    {
      num: "05",
      badge: "Personal RM",
      title: "Dedicated Loan Relationship Manager",
      desc: "Get an experienced loan specialist assigned to your case who handles paperwork, answers questions, and coordinates disbursal.",
      icon: <UsersIcon className="w-5 h-5 text-white" />,
      color: "from-[#0080C0] to-[#0060A0]",
      topBar: "from-[#0080C0] to-[#0060A0]",
      glowBg: "bg-[#0080C0]/20",
      activeBorder: "border-[#0080C0]/45 shadow-xl shadow-[#0080C0]/12",
      activeRing: "ring-4 ring-[#0080C0]/15",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="py-10 lg:py-8 lg:py-10 bg-gradient-to-b from-[#EBF5FB]/75 via-[#F8FBFF] to-[#EBF8F0]/60 text-slate-900 relative overflow-hidden border-t border-[#0068A8]/15"
    >
      
      {/* Background Luminous Light Blur Orbs (soft glowing depth in lighter shades) */}
      <div className="absolute top-1/4 left-10 w-[550px] h-[450px] bg-teal-200/50 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[500px] bg-cyan-200/50 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-emerald-200/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-amber-100/60 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-white/80 rounded-full blur-[90px] pointer-events-none" />

      {/* Subtle micro dot grid for delicate light refraction */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(13,148,136,0.1)_1px,transparent_1px)] [background-size:26px_26px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-8 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-widest mb-2 border border-[#0068A8]/25 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            <span>Unbeatable Advantages</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            WHY CHOOSE US ?
          </h2>

          <p className="mt-2 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            Over 50,000 customers trust Loan Vidhi for their personal, home, and business credit requirements. Here is how we make your borrowing journey effortless:
          </p>
        </div>

        {/* 5 Frosted Light Glass Cards + 1 Golden Amber Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          {points.map((pt, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={pt.title}
                onMouseEnter={() => setActiveIndex(idx)}
                style={{ transitionDelay: isVisible ? `${idx * 90}ms` : "0ms" }}
                className={`bg-white/90 backdrop-blur-md relative rounded-3xl p-7 transition-all duration-500 ease-out flex flex-col justify-between group overflow-hidden border text-slate-800 cursor-default ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  isActive
                    ? `-translate-y-2 ${pt.activeBorder}`
                    : "border-teal-100/90 shadow-xs hover:-translate-y-2 hover:shadow-xl hover:border-teal-300"
                } ${idx === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${pt.topBar} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Soft Corner Glow */}
                <div
                  className={`pointer-events-none -right-10 -top-10 absolute w-32 h-32 rounded-full ${pt.glowBg} blur-2xl transition-opacity duration-500 ${
                    isActive ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                  }`}
                />

                <div className="relative">
                  {/* Header row with icon badge & status pill */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${pt.color} flex items-center justify-center shadow-md shadow-black/10 ring-1 ring-white/50 transition-all duration-300 ${
                        isActive
                          ? `scale-110 -rotate-3 ${pt.activeRing}`
                          : "group-hover:scale-110 group-hover:-rotate-3"
                      }`}
                    >
                      {pt.icon}
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] border border-[#0068A8]/20 shadow-2xs">
                      {pt.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold tracking-tight text-slate-900 mb-2.5 leading-snug">
                    {pt.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {pt.desc}
                  </p>
                </div>

                {/* Bottom tag */}
                <div className="relative mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#009045] transition-colors">
                  <span>Verified Lending Standard</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        isActive ? "bg-[#009045] scale-100 live-pulse" : "bg-slate-200 scale-75"
                      }`}
                    />
                    <span
                      className={`text-[#009045] text-sm transition-transform duration-300 ${
                        isActive ? "scale-125" : "group-hover:scale-125"
                      }`}
                    >
                      ✓
                    </span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Quick Apply Card in the 6th slot - Logo Gold */}
          <div
            style={{ transitionDelay: isVisible ? "450ms" : "0ms" }}
            className={`bg-gradient-to-br from-[#FFC000] via-[#F7B900] to-[#E5A000] rounded-3xl p-7 text-slate-950 shadow-lg border border-[#FFC000]/70 backdrop-blur-xl flex flex-col justify-between hover:-translate-y-2 hover:shadow-xl hover:shadow-[#F7B900]/30 transition-all duration-500 ease-out relative overflow-hidden group ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Top border edge highlight & subtle corner glow */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none" />
            <div className="pointer-events-none -right-8 -bottom-8 absolute w-36 h-36 rounded-full bg-white/20 blur-2xl group-hover:scale-150 transition-transform duration-500" />

            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-slate-950/15 flex items-center justify-center font-bold text-xl mb-5 ring-1 ring-slate-950/20 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                ★
              </div>
              <h3 className="text-xl font-black tracking-tight mb-2 text-slate-950">
                Ready to Experience the Difference?
              </h3>
              <p className="text-slate-900/90 text-xs sm:text-sm leading-relaxed font-medium">
                Check your personalized loan options with zero commitment. Free quote in under 2 minutes.
              </p>
            </div>

            <button
              onClick={() => onOpenApply("General Loan")}
              className="group/btn relative overflow-hidden mt-6 w-full py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <span className="relative">Get Started Now</span>
              <ArrowRightIcon className="relative w-4 h-4 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
