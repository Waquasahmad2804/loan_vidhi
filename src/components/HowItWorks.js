"use client";

import React, { useState, useEffect, useRef } from "react";
import { LightBulbIcon, WalletIcon, BanknotesIcon, ArrowRightIcon, SparklesIcon, CheckCircleIcon } from "./Icons";

export default function HowItWorks({ onOpenApply }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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
      setActiveStep((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

  const steps = [
    {
      step: "01",
      title: "Step One: Fill Online Application Form",
      subtitle: "Takes only 2 minutes",
      desc: "Fill in basic personal, income, and loan requirements on our secure digital portal. Zero paperwork or branch visits needed.",
      icon: <LightBulbIcon className="w-7 h-7 text-[#B37D00]" />,
      circleBg: "bg-[#FFF9E6] border-[#F7B900]/35",
      activeRing: "ring-4 ring-[#FFC000]/25",
      activeBorder: "border-[#F7B900]/65 shadow-xl shadow-[#F7B900]/12",
      topBar: "from-[#FFC000] to-[#E5A000]",
      glowBg: "bg-[#FFC000]/20",
      stepActiveText: "text-[#FFC000]/45",
      accent: "text-[#B37D00]",
      checkColor: "text-[#E5A000]",
      tag: "Quick Form",
    },
    {
      step: "02",
      title: "Step Two: Compare & Get Instant Sanction",
      subtitle: "Smart lender matching",
      desc: "Our automated matchmaking engine checks 50+ banks, secures the lowest available interest rates, and issues an instant in-principle sanction.",
      icon: <WalletIcon className="w-7 h-7 text-[#009045]" />,
      circleBg: "bg-[#EBF8F0] border-[#009045]/25",
      activeRing: "ring-4 ring-[#009045]/15",
      activeBorder: "border-[#009045]/45 shadow-xl shadow-[#009045]/12",
      topBar: "from-[#009045] to-[#00A854]",
      glowBg: "bg-[#009045]/20",
      stepActiveText: "text-[#009045]/30",
      accent: "text-[#009045]",
      checkColor: "text-[#009045]",
      tag: "Instant Match",
    },
    {
      step: "03",
      title: "Step Three: Receive Funds in Bank Account",
      subtitle: "Disbursal in 24-48 Hours",
      desc: "Complete digital e-mandate and e-sign. Your loan amount is transferred directly to your bank account with complete transparency.",
      icon: <BanknotesIcon className="w-7 h-7 text-[#0068A8]" />,
      circleBg: "bg-[#EBF5FB] border-[#0068A8]/25",
      activeRing: "ring-4 ring-[#0068A8]/15",
      activeBorder: "border-[#0068A8]/45 shadow-xl shadow-[#0068A8]/12",
      topBar: "from-[#0068A8] to-[#0080C0]",
      glowBg: "bg-[#0080C0]/20",
      stepActiveText: "text-[#0068A8]/30",
      accent: "text-[#0068A8]",
      checkColor: "text-[#0068A8]",
      tag: "Direct Disbursal",
    },
  ];

  const progressWidth = activeStep === 0 ? "0%" : activeStep === 1 ? "50%" : "100%";

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="pt-8 pb-20 lg:pt-10 lg:pb-24 bg-slate-50/70 relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-16 left-1/4 w-80 h-80 bg-amber-100/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-80 h-80 bg-sky-100/40 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-slate-700 text-xs font-bold uppercase tracking-widest mb-3 border border-slate-200 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            Seamless 3-Step Process
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            HOW WE WORK ?
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            From application to disbursal in record time. We simplified borrowing so you can focus on what matters most.
          </p>
        </div>

        {/* 3 Step Cards in Elevated Animated Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Track & Flowing Progress Line for Desktop */}
          <div className="hidden md:block absolute top-1/2 left-[16%] right-[16%] h-1 -translate-y-12 z-0 rounded-full bg-slate-200/80 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FFC000] via-[#009045] to-[#0068A8] transition-all duration-700 ease-out rounded-full"
              style={{ width: progressWidth }}
            />
            <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-connector-flow" />
          </div>

          {steps.map((st, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={st.step}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setActiveStep(idx);
                }}
                onMouseLeave={() => setIsPaused(false)}
                style={{ transitionDelay: isVisible ? `${idx * 120}ms` : "0ms" }}
                className={`bg-white rounded-3xl p-8 border relative z-10 flex flex-col justify-between group overflow-hidden cursor-default transition-all duration-500 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  isActive
                    ? `-translate-y-2 ${st.activeBorder}`
                    : "border-slate-200/80 shadow-xs hover:-translate-y-2"
                }`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${st.topBar} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Soft Corner Glow */}
                <div
                  className={`pointer-events-none -right-10 -top-10 absolute w-32 h-32 rounded-full ${st.glowBg} blur-2xl transition-opacity duration-500 ${
                    isActive ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                  }`}
                />

                <div className="relative">
                  {/* Illustrated Badge Circle */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-16 h-16 rounded-2xl ${st.circleBg} border flex items-center justify-center shadow-2xs transition-all duration-300 ${
                        isActive
                          ? `scale-110 -rotate-3 ${st.activeRing}`
                          : "group-hover:scale-110 group-hover:-rotate-3"
                      }`}
                    >
                      {st.icon}
                    </div>
                    <span
                      className={`text-4xl font-black transition-all duration-300 ${
                        isActive
                          ? `${st.stepActiveText} scale-110`
                          : "text-slate-200 group-hover:text-sky-200 group-hover:scale-110"
                      }`}
                    >
                      {st.step}
                    </span>
                  </div>

                  <div className={`text-[11px] font-bold uppercase tracking-wider ${st.accent} mb-1.5`}>
                    {st.tag}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-2.5 leading-snug">
                    {st.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                <div className="relative mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon
                      className={`w-4 h-4 transition-transform duration-300 ${st.checkColor} ${
                        isActive ? "scale-110" : "group-hover:scale-110"
                      }`}
                    />
                    <span className={isActive ? "text-slate-800 transition-colors" : "transition-colors"}>
                      {st.subtitle}
                    </span>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      isActive ? "bg-emerald-500 scale-100 live-pulse" : "bg-slate-200 scale-75"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button at bottom */}
        <div
          className={`text-center mt-12 transition-all duration-700 delay-300 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={() => onOpenApply("General Loan")}
            className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md shadow-[#0068A8]/20 hover:shadow-lg hover:shadow-[#0068A8]/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer inline-flex items-center gap-2.5"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <span className="relative">Start Your Application Now</span>
            <ArrowRightIcon className="relative w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
