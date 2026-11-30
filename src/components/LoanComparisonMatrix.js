"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowRightIcon, SparklesIcon } from "./Icons";

export default function LoanComparisonMatrix({ onOpenApply }) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeRow, setActiveRow] = useState(0);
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

  const comparisonData = [
    {
      type: "Personal Loan",
      rate: "10.25% - 14.50%",
      maxAmount: "Up to ₹40 Lakhs",
      tenure: "1 to 5 Years",
      fee: "0.5% - 1.5%",
      foreclosure: "0% after 6-12 months",
      turnaround: "Same Day (24 Hrs)",
      tag: "Most Popular",
      tagColor: "bg-[#EBF5FB] text-[#0068A8] border border-[#0068A8]/20",
      dotColor: "bg-[#0068A8]",
      accentColor: "#0068A8",
    },
    {
      type: "Home Loan",
      rate: "8.40% - 9.25%",
      maxAmount: "Up to ₹10 Crores",
      tenure: "Up to 30 Years",
      fee: "Zero - ₹5,000 Flat",
      foreclosure: "0% Nil (RBI Mandated)",
      turnaround: "3 - 7 Days",
      tag: "Lowest Interest",
      tagColor: "bg-[#EBF8F0] text-[#009045] border border-[#009045]/20",
      dotColor: "bg-[#009045]",
      accentColor: "#009045",
    },
    {
      type: "Business Loan",
      rate: "11.20% - 16.00%",
      maxAmount: "Up to ₹5 Crores",
      tenure: "1 to 7 Years",
      fee: "1.0% - 2.0%",
      foreclosure: "0% - 2% (Floating/Fixed)",
      turnaround: "24 - 48 Hours",
      tag: "Collateral-Free",
      tagColor: "bg-[#EBF5FB] text-[#0080C0] border border-[#0080C0]/20",
      dotColor: "bg-[#0080C0]",
      accentColor: "#0080C0",
    },
    {
      type: "Mortgage / LAP",
      rate: "9.00% - 10.75%",
      maxAmount: "Up to ₹7.5 Crores",
      tenure: "Up to 15 Years",
      fee: "0.5% - 1.0%",
      foreclosure: "0% Nil on floating",
      turnaround: "4 - 7 Days",
      tag: "High Liquidity",
      tagColor: "bg-[#FFF9E6] text-[#9A6B00] border border-[#F7B900]/35",
      dotColor: "bg-[#E5A000]",
      accentColor: "#E5A000",
    },
    {
      type: "Education Loan",
      rate: "9.25% - 12.00%",
      maxAmount: "Up to ₹1.5 Crores",
      tenure: "Up to 15 Years",
      fee: "Nil on select lenders",
      foreclosure: "0% Nil",
      turnaround: "3 - 5 Days",
      tag: "Moratorium Period",
      tagColor: "bg-[#FDF0F3] text-[#DE1E4F] border border-[#DE1E4F]/20",
      dotColor: "bg-[#DE1E4F]",
      accentColor: "#DE1E4F",
    },
  ];

  const rowCount = comparisonData.length;

  useEffect(() => {
    if (!isVisible || isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveRow((prev) => (prev + 1) % rowCount);
    }, 2400);
    return () => clearInterval(timer);
  }, [isVisible, isPaused, rowCount]);

  return (
    <section
      ref={sectionRef}
      id="comparison"
      className="pt-20 pb-6 lg:pt-24 lg:pb-8 bg-slate-50/70 relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-16 left-1/4 w-96 h-96 bg-sky-100/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-96 h-96 bg-teal-100/35 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-14 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-slate-700 text-xs font-bold uppercase tracking-widest mb-3 border border-slate-200 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            Complete Market Transparency
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            COMPARE LOAN PRODUCTS AT A GLANCE
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Side-by-side benchmark comparison to help you choose the smartest borrowing strategy.
          </p>
        </div>

        {/* Comparison Table in Elevated Animated Style */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`relative overflow-hidden border border-slate-200/90 rounded-3xl shadow-md shadow-slate-200/50 bg-white transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Top Gradient Accent Bar (4 Logo Colors) */}
          <div className="h-1 w-full bg-gradient-to-r from-[#0068A8] via-[#009045] via-[#FFC000] to-[#DE1E4F]" />

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-700">
              <thead className="bg-slate-50/95 text-slate-700 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="py-4 px-5">Loan Type</th>
                  <th className="py-4 px-5">Interest Rate (p.a.)</th>
                  <th className="py-4 px-5">Max Loan Amount</th>
                  <th className="py-4 px-5">Tenure</th>
                  <th className="py-4 px-5">Processing Fee</th>
                  <th className="py-4 px-5">Turnaround</th>
                  <th className="py-4 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {comparisonData.map((row, idx) => {
                  const isActive = activeRow === idx;
                  return (
                    <tr
                      key={row.type}
                      onMouseEnter={() => setActiveRow(idx)}
                      style={{
                        boxShadow: isActive ? `inset 4px 0 0 ${row.accentColor}` : "inset 0 0 0 transparent",
                        transitionDelay: isVisible ? `${idx * 65}ms` : "0ms",
                      }}
                      className={`transition-all duration-300 group cursor-default ${
                        isVisible ? "opacity-100" : "opacity-0"
                      } ${
                        isActive ? "bg-[#EBF5FB]/70" : "hover:bg-slate-50/80"
                      }`}
                    >
                      <td className="py-4 px-5">
                        <div
                          className={`font-extrabold text-base transition-colors duration-200 ${
                            isActive ? "text-[#0068A8]" : "text-slate-900 group-hover:text-[#0068A8]"
                          }`}
                        >
                          {row.type}
                        </div>
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-1 ${row.tagColor}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${row.dotColor} ${isActive ? "live-pulse" : ""}`} />
                          <span>{row.tag}</span>
                        </span>
                      </td>
                      <td className="py-4 px-5 font-bold text-[#0068A8] text-base tabular-nums">
                        {row.rate}
                      </td>
                      <td className="py-4 px-5 font-semibold text-slate-800">
                        {row.maxAmount}
                      </td>
                      <td className="py-4 px-5 text-slate-600">
                        {row.tenure}
                      </td>
                      <td className="py-4 px-5 text-slate-500 text-xs">
                        {row.fee}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-xs font-bold transition-colors duration-200 ${
                            isActive
                              ? "bg-white text-[#0068A8] shadow-2xs border border-[#0068A8]/25"
                              : "text-slate-800"
                          }`}
                        >
                          {row.turnaround}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => onOpenApply(row.type)}
                          className={`group/btn relative overflow-hidden inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs hover:shadow-md hover:shadow-[#0068A8]/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                            isActive ? "shadow-md shadow-[#0068A8]/20" : ""
                          }`}
                        >
                          <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                          <span className="relative">Apply Now</span>
                          <ArrowRightIcon className="relative w-3.5 h-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footnote */}
        <div className="mt-4 text-center text-xs text-slate-400">
          * Interest rates and processing fees are subject to applicant credit profile, income verification, and lending bank terms.
        </div>

      </div>
    </section>
  );
}
