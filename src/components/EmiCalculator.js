"use client";

import React, { useState, useId, useEffect, useRef } from "react";
import { CalculatorIcon, ArrowRightIcon } from "./Icons";

function useAnimatedNumber(target, duration = 320) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const start = currentRef.current;
    const diff = target - start;
    if (diff === 0) return;

    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    let rafId;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(start + diff * eased);
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return display;
}

export default function EmiCalculator({ onOpenApply }) {
  const [amount, setAmount] = useState(1500000); // 15 Lakhs
  const [rate, setRate] = useState(8.75); // 8.75%
  const [tenureYears, setTenureYears] = useState(15); // 15 Years
  const [showAmortization, setShowAmortization] = useState(false);
  const [hoveredSegment, setHoveredSegment] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);

  const amountSliderId = useId();
  const rateSliderId = useId();
  const tenureSliderId = useId();
  const principalGradId = useId();
  const interestGradId = useId();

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

  // EMI calculation
  const monthlyRate = rate / 12 / 100;
  const totalMonths = tenureYears * 12;

  const emi =
    monthlyRate > 0
      ? Math.round(
          (amount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
            (Math.pow(1 + monthlyRate, totalMonths) - 1)
        )
      : Math.round(amount / totalMonths);

  const totalPayment = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayment - amount);

  const principalRatio = Math.max(1, Math.min(99, Math.round((amount / totalPayment) * 100)));
  const interestRatio = 100 - principalRatio;

  // Animated display numbers
  const animatedEmi = useAnimatedNumber(emi);
  const animatedInterest = useAnimatedNumber(totalInterest);
  const animatedTotalPayment = useAnimatedNumber(totalPayment);
  const animatedPrincipalRatio = useAnimatedNumber(principalRatio);

  // Slider fill percentages
  const amountPercent = ((amount - 50000) / (10000000 - 50000)) * 100;
  const ratePercent = ((rate - 7.5) / (22 - 7.5)) * 100;
  const tenurePercent = ((tenureYears - 1) / (30 - 1)) * 100;

  // SVG Donut Chart calculation
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const principalStroke = (principalRatio / 100) * circumference;
  const interestStroke = circumference - principalStroke;

  const presets = [
    { label: "₹5 Lakhs", val: 500000 },
    { label: "₹10 Lakhs", val: 1000000 },
    { label: "₹25 Lakhs", val: 2500000 },
    { label: "₹50 Lakhs", val: 5000000 },
    { label: "₹1 Crore", val: 10000000 },
  ];

  // Simplified yearly amortization for the first 5 years
  const amortizationSchedule = [];
  let balance = amount;
  for (let year = 1; year <= Math.min(5, tenureYears); year++) {
    const interestPaidYear = Math.round(balance * (rate / 100));
    const principalPaidYear = Math.round(emi * 12 - interestPaidYear);
    balance = Math.max(0, balance - principalPaidYear);
    amortizationSchedule.push({
      year,
      principalPaid: principalPaidYear,
      interestPaid: interestPaidYear,
      balance,
    });
  }

  return (
    <section
      ref={sectionRef}
      id="emi-calculator"
      className="pt-8 pb-6 lg:pt-10 lg:pb-8 bg-white relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-sky-100/50 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl" />

      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-widest mb-3 border border-[#0068A8]/20 shadow-2xs">
            <CalculatorIcon className="w-3.5 h-3.5 text-[#0068A8]" />
            Financial Planning Tool
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            SMART EMI CALCULATOR
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Fine-tune your monthly installments and view your principal vs interest distribution in real time.
          </p>
        </div>

        {/* Main Box: Left Light Controls, Right Elevated Summary Card */}
        <div className="bg-slate-50/85 backdrop-blur-xs rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-md shadow-slate-200/50 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Sliders (7 cols - Clean Light) */}
            <div className="lg:col-span-7 space-y-7">
              
              {/* Loan Amount */}
              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor={amountSliderId} className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Loan Amount
                  </label>
                  <div className="text-lg font-black text-[#0068A8] bg-white px-3.5 py-1 rounded-xl border border-[#0068A8]/25 shadow-xs tabular-nums transition-all duration-200 group-hover:border-[#0068A8]/45">
                    ₹{amount.toLocaleString("en-IN")}
                  </div>
                </div>
                <input
                  id={amountSliderId}
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0068a8 ${amountPercent}%, #e2e8f0 ${amountPercent}%)`,
                    "--slider-color": "#0068a8",
                    "--slider-glow": "rgba(0, 104, 168, 0.22)",
                  }}
                  className="emi-slider w-full h-2.5 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-medium">
                  <span>₹50,000</span>
                  <span>₹50 Lakhs</span>
                  <span>₹1 Crore</span>
                </div>

                {/* Preset Chips */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {presets.map((preset) => (
                    <button
                      key={preset.label}
                      onClick={() => setAmount(preset.val)}
                      className={`px-3 py-1.5 text-xs rounded-xl font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                        amount === preset.val
                          ? "bg-gradient-to-r from-[#0068A8] to-[#0080C0] text-white shadow-sm shadow-[#0068A8]/25 ring-2 ring-[#0068A8]/20"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-[#0068A8]/30 hover:text-[#0068A8] hover:bg-[#EBF5FB]/50"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interest Rate */}
              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor={rateSliderId} className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Interest Rate (% per annum)
                  </label>
                  <div className="text-lg font-black text-[#009045] bg-white px-3.5 py-1 rounded-xl border border-[#009045]/25 shadow-xs tabular-nums transition-all duration-200 group-hover:border-[#009045]/45">
                    {rate}%
                  </div>
                </div>
                <input
                  id={rateSliderId}
                  type="range"
                  min="7.5"
                  max="22"
                  step="0.25"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #009045 ${ratePercent}%, #e2e8f0 ${ratePercent}%)`,
                    "--slider-color": "#009045",
                    "--slider-glow": "rgba(0, 144, 69, 0.22)",
                  }}
                  className="emi-slider w-full h-2.5 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-medium">
                  <span>7.5% (Home Loans)</span>
                  <span>10.5% (Personal)</span>
                  <span>22% (Max)</span>
                </div>
              </div>

              {/* Tenure */}
              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <label htmlFor={tenureSliderId} className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Loan Tenure (Years)
                  </label>
                  <div className="text-lg font-black text-[#B37D00] bg-white px-3.5 py-1 rounded-xl border border-[#F7B900]/40 shadow-xs tabular-nums transition-all duration-200 group-hover:border-[#F7B900]/70">
                    {tenureYears} Years ({tenureYears * 12} Months)
                  </div>
                </div>
                <input
                  id={tenureSliderId}
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #e5a000 ${tenurePercent}%, #e2e8f0 ${tenurePercent}%)`,
                    "--slider-color": "#e5a000",
                    "--slider-glow": "rgba(229, 160, 0, 0.24)",
                  }}
                  className="emi-slider w-full h-2.5 rounded-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-2 font-medium">
                  <span>1 Year</span>
                  <span>15 Years</span>
                  <span>30 Years</span>
                </div>
              </div>

            </div>

            {/* Right Summary Card (5 cols) - Elevated Financial Box */}
            <div className="lg:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#EBF5FB]/95 via-white to-[#FFF9E6]/50 rounded-2xl p-6 sm:p-8 text-slate-800 border border-[#0068A8]/25 shadow-lg shadow-[#0068A8]/5 hover:shadow-xl hover:shadow-[#0068A8]/10 transition-all duration-300 flex flex-col justify-between">
              {/* Top Accent Bar & Soft Decorative Glow */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0068A8] via-[#009045] to-[#FFC000]" />
              <div className="pointer-events-none -right-10 -top-10 absolute w-36 h-36 rounded-full bg-[#0080C0]/15 blur-2xl" />

              <div className="relative">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0068A8] block">
                  Estimated Monthly Installment (EMI)
                </span>
                <div className="text-3xl sm:text-4xl font-black mt-2 text-slate-900 tabular-nums tracking-tight">
                  ₹{animatedEmi.toLocaleString("en-IN")}
                  <span className="text-xs font-semibold text-slate-500 ml-1.5">/ month</span>
                </div>

                {/* Donut Chart Visual */}
                <div className="mt-6 flex items-center justify-center gap-6">
                  <div className="relative w-28 h-28 shrink-0 group/chart">
                    <svg className="w-full h-full -rotate-90 drop-shadow-xs transition-transform duration-300 group-hover/chart:scale-105" viewBox="0 0 128 128">
                      <defs>
                        <linearGradient id={principalGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#0080c0" />
                          <stop offset="100%" stopColor="#0060a0" />
                        </linearGradient>
                        <linearGradient id={interestGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ffc000" />
                          <stop offset="100%" stopColor="#de1e4f" />
                        </linearGradient>
                      </defs>
                      {/* Background circle (Total Interest) */}
                      <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        fill="none"
                        stroke={`url(#${interestGradId})`}
                        strokeWidth={hoveredSegment === "interest" ? "16" : "14"}
                        className="transition-all duration-300"
                        opacity={hoveredSegment === "principal" ? 0.55 : 1}
                      />
                      {/* Foreground Principal stroke */}
                      <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        fill="none"
                        stroke={`url(#${principalGradId})`}
                        strokeWidth={hoveredSegment === "principal" ? "16" : "14"}
                        strokeDasharray={`${principalStroke} ${circumference}`}
                        strokeLinecap="round"
                        className="transition-all duration-500 ease-out"
                        opacity={hoveredSegment === "interest" ? 0.55 : 1}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                      <span className="text-[10px] text-slate-400 uppercase font-bold">
                        {hoveredSegment === "interest" ? "Interest" : "Principal"}
                      </span>
                      <span className="text-sm font-black text-slate-900 tabular-nums">
                        {hoveredSegment === "interest" ? 100 - animatedPrincipalRatio : animatedPrincipalRatio}%
                      </span>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="space-y-2 text-xs">
                    <div
                      onMouseEnter={() => setHoveredSegment("principal")}
                      onMouseLeave={() => setHoveredSegment(null)}
                      className="flex items-center gap-2.5 p-1.5 -m-1.5 rounded-xl hover:bg-white/80 transition-colors cursor-default"
                    >
                      <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#0080C0] to-[#0060A0] shrink-0 shadow-2xs" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-bold">Principal Amount</div>
                        <div className="font-extrabold text-slate-900 tabular-nums">₹{amount.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                    <div
                      onMouseEnter={() => setHoveredSegment("interest")}
                      onMouseLeave={() => setHoveredSegment(null)}
                      className="flex items-center gap-2.5 p-1.5 -m-1.5 rounded-xl hover:bg-white/80 transition-colors cursor-default"
                    >
                      <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#FFC000] to-[#DE1E4F] shrink-0 shadow-2xs" />
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase font-bold">Total Interest</div>
                        <div className="font-extrabold text-[#B37D00] tabular-nums">₹{animatedInterest.toLocaleString("en-IN")}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total Payment Line */}
                <div className="mt-6 pt-4 border-t border-slate-200/90 flex justify-between items-center text-xs">
                  <span className="text-slate-600 font-semibold">Total Payable (Principal + Interest):</span>
                  <span className="text-base font-black text-[#0068A8] tabular-nums">
                    ₹{animatedTotalPayment.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="relative mt-6 pt-4 border-t border-slate-200/90 space-y-2.5">
                <button
                  onClick={() => onOpenApply("Custom Loan", amount.toString())}
                  className="group/btn relative overflow-hidden w-full py-3.5 bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md shadow-[#0068A8]/20 hover:shadow-lg hover:shadow-[#0068A8]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="relative">Apply For This Loan Plan</span>
                  <ArrowRightIcon className="relative w-4 h-4 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>

                <button
                  onClick={() => setShowAmortization(!showAmortization)}
                  className="w-full text-center text-[11px] text-slate-500 hover:text-[#0068A8] font-semibold transition-colors cursor-pointer py-1"
                >
                  {showAmortization ? "Hide Amortization Table ▲" : "View 5-Year Amortization Schedule ▼"}
                </button>
              </div>

            </div>

          </div>

          {/* Amortization Schedule Dropdown */}
          {showAmortization && (
            <div className="mt-8 pt-6 border-t border-slate-200 animate-fade-slide-down">
              <h4 className="font-extrabold text-sm text-slate-900 mb-3">
                First 5 Years Payment Breakdown Schedule
              </h4>
              <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-xs">
                <table className="w-full text-left text-xs text-slate-700">
                  <thead className="bg-slate-100/90 text-slate-700 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Year</th>
                      <th className="py-2.5 px-3">Principal Repaid (Annual)</th>
                      <th className="py-2.5 px-3">Interest Paid (Annual)</th>
                      <th className="py-2.5 px-3">Split</th>
                      <th className="py-2.5 px-3">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {amortizationSchedule.map((row) => {
                      const yearlyTotal = Math.max(1, row.principalPaid + row.interestPaid);
                      const rowPrincipalPct = Math.round((row.principalPaid / yearlyTotal) * 100);
                      return (
                        <tr key={row.year} className="hover:bg-[#EBF5FB]/50 transition-colors">
                          <td className="py-2.5 px-3 font-bold text-slate-900">Year {row.year}</td>
                          <td className="py-2.5 px-3 text-[#0068A8] font-semibold tabular-nums">₹{row.principalPaid.toLocaleString("en-IN")}</td>
                          <td className="py-2.5 px-3 text-[#B37D00] font-semibold tabular-nums">₹{row.interestPaid.toLocaleString("en-IN")}</td>
                          <td className="py-2.5 px-3 w-28">
                            <div className="h-1.5 w-full rounded-full bg-[#FFC000]/80 overflow-hidden flex">
                              <div
                                className="h-full bg-[#0068A8] transition-all duration-500"
                                style={{ width: `${Math.max(0, Math.min(100, rowPrincipalPct))}%` }}
                              />
                            </div>
                          </td>
                          <td className="py-2.5 px-3 font-bold text-slate-800 tabular-nums">₹{row.balance.toLocaleString("en-IN")}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
