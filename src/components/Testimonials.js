"use client";

import React, { useState, useEffect, useRef } from "react";
import { StarIcon, ShieldCheckIcon, SparklesIcon } from "./Icons";

export default function Testimonials() {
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
      setActiveIndex((prev) => (prev + 1) % 3);
    }, 3200);
    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

  const reviews = [
    {
      name: "Rajesh Kulkarni",
      role: "Senior Software Engineer, Pune",
      loanType: "Personal Loan • ₹8,50,000",
      avatarBg: "bg-[#EBF5FB] text-[#0068A8] border border-[#0068A8]/25",
      activeRing: "ring-4 ring-[#0068A8]/15",
      activeBorder: "border-[#0068A8]/45 shadow-xl shadow-[#0068A8]/12",
      topBar: "from-[#0068A8] to-[#0080C0]",
      glowBg: "bg-[#0080C0]/20",
      quoteColor: "text-[#0068A8]/15",
      initials: "RK",
      rating: 5,
      content:
        "I urgently needed funds for a family medical procedure. Traditional banks quoted high processing fees and 10 days turnaround. Loan Vidhi got my loan sanctioned in 45 minutes at 10.4% from ICICI Bank. Absolutely life-saving service!",
    },
    {
      name: "Sneha & Amit Mehta",
      role: "Chartered Accountants, Mumbai",
      loanType: "Home Loan • ₹65,00,000",
      avatarBg: "bg-[#EBF8F0] text-[#009045] border border-[#009045]/25",
      activeRing: "ring-4 ring-[#009045]/15",
      activeBorder: "border-[#009045]/45 shadow-xl shadow-[#009045]/12",
      topBar: "from-[#009045] to-[#00A854]",
      glowBg: "bg-[#009045]/20",
      quoteColor: "text-[#009045]/15",
      initials: "SM",
      rating: 5,
      content:
        "Securing a home loan was very daunting until we contacted Loan Vidhi. Our dedicated relationship manager negotiated an unbeatable 8.40% interest rate with HDFC and handled every document. 100% transparent and zero headaches.",
    },
    {
      name: "Vikramjit Singh",
      role: "Manufacturing MSME Owner, Delhi NCR",
      loanType: "Business Loan • ₹35,00,000",
      avatarBg: "bg-[#FDF0F3] text-[#DE1E4F] border border-[#DE1E4F]/25",
      activeRing: "ring-4 ring-[#DE1E4F]/15",
      activeBorder: "border-[#DE1E4F]/45 shadow-xl shadow-[#DE1E4F]/12",
      topBar: "from-[#DE1E4F] to-[#E02050]",
      glowBg: "bg-[#DE1E4F]/20",
      quoteColor: "text-[#DE1E4F]/15",
      initials: "VS",
      rating: 5,
      content:
        "We needed urgent working capital to fulfill a massive export order. Loan Vidhi arranged an unsecured business loan within 36 hours without demanding collateral. Truly the best financial partner an entrepreneur can have.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="pt-16 pb-10 lg:pt-20 lg:pb-12 bg-slate-50/70 relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-12 left-1/4 w-80 h-80 bg-sky-100/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-8 right-1/4 w-80 h-80 bg-amber-100/35 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF9E6] text-[#9A6B00] text-xs font-bold uppercase tracking-widest mb-3 border border-[#F7B900]/40 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#E5A000]" />
            Verified Customer Stories
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            TRUSTED BY 50,000+ BORROWERS
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            Real stories from individuals and business owners who unlocked their dreams with Loan Vidhi.
          </p>
        </div>

        {/* 3 Testimonial Cards in Elevated Animated Style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={r.name}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setActiveIndex(idx);
                }}
                onMouseLeave={() => setIsPaused(false)}
                style={{ transitionDelay: isVisible ? `${idx * 120}ms` : "0ms" }}
                className={`bg-white rounded-3xl p-8 border relative overflow-hidden flex flex-col justify-between group cursor-default transition-all duration-500 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${
                  isActive
                    ? `-translate-y-2 ${r.activeBorder}`
                    : "border-slate-200/80 shadow-xs hover:-translate-y-2"
                }`}
              >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${r.topBar} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Soft Corner Glow */}
                <div
                  className={`pointer-events-none -right-10 -top-10 absolute w-32 h-32 rounded-full ${r.glowBg} blur-2xl transition-opacity duration-500 ${
                    isActive ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                  }`}
                />

                {/* Decorative Quote Watermark */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-4 right-6 font-serif text-7xl leading-none select-none transition-all duration-300 ${
                    isActive
                      ? `${r.quoteColor} scale-110`
                      : "text-slate-100 group-hover:scale-110"
                  }`}
                >
                  &ldquo;
                </span>

                <div className="relative">
                  {/* Star rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(r.rating)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`w-4 h-4 fill-[#FFC000] text-[#FFC000] transition-transform duration-300 ${
                          isActive ? "scale-110" : "group-hover:scale-110"
                        }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-slate-700 ml-1.5">5.0</span>
                  </div>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed italic mb-6">
                    &ldquo;{r.content}&rdquo;
                  </p>
                </div>

                {/* Author info */}
                <div className="relative pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl ${r.avatarBg} font-bold text-sm flex items-center justify-center shadow-2xs shrink-0 transition-all duration-300 ${
                        isActive
                          ? `scale-110 -rotate-3 ${r.activeRing}`
                          : "group-hover:scale-110 group-hover:-rotate-3"
                      }`}
                    >
                      {r.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 leading-tight">
                        {r.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {r.role}
                      </p>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-[#009045] mt-0.5">
                        <ShieldCheckIcon className="w-3 h-3 text-[#009045] shrink-0" />
                        <span>{r.loanType}</span>
                      </div>
                    </div>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-all duration-300 ${
                      isActive ? "bg-[#009045] scale-100 live-pulse" : "bg-slate-200 scale-75"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Spotlight Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {reviews.map((r, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={r.name}
                type="button"
                aria-label={`Highlight testimonial from ${r.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? "w-7 bg-[#0068A8]" : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
