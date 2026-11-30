"use client";

import React, { useState } from "react";
import { SparklesIcon, CheckCircleIcon, ArrowRightIcon, ShieldCheckIcon, CurrencyRupeeIcon } from "./Icons";

export default function QuickEligibilityChecker({ onOpenApply }) {
  const [employment, setEmployment] = useState("Salaried");
  const [monthlyIncome, setMonthlyIncome] = useState(60000);
  const [loanType, setLoanType] = useState("Personal Loan");
  const [existingEmi, setExistingEmi] = useState(0);

  // Dynamic eligibility calculation
  const disposableIncome = Math.max(0, monthlyIncome * 0.55 - existingEmi);
  let maxEligibleAmount = 0;
  let estimatedRate = 10.25;

  if (loanType === "Personal Loan") {
    estimatedRate = 10.25;
    maxEligibleAmount = Math.round(disposableIncome * 36);
  } else if (loanType === "Home Loan") {
    estimatedRate = 8.40;
    maxEligibleAmount = Math.round(disposableIncome * 90);
  } else if (loanType === "Business Loan") {
    estimatedRate = 11.50;
    maxEligibleAmount = Math.round(disposableIncome * 48);
  } else {
    estimatedRate = 9.00;
    maxEligibleAmount = Math.round(disposableIncome * 60);
  }

  const matchedBanks = [
    { name: "HDFC Bank", rate: `${estimatedRate}%`, tag: "Fast Sanction", time: "Under 2 hrs" },
    { name: "State Bank of India", rate: `${(estimatedRate - 0.25).toFixed(2)}%`, tag: "Lowest Rate", time: "24-48 hrs" },
    { name: "ICICI Bank", rate: `${(estimatedRate + 0.15).toFixed(2)}%`, tag: "Instant Disbursal", time: "Same Day" },
  ];

  return (
    <section id="eligibility" className="pt-8 pb-20 lg:pt-10 bg-slate-50/70 text-slate-800 relative overflow-hidden border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-widest mb-3 border border-[#0068A8]/20">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            AI-Powered Matchmaking Engine
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            CHECK YOUR LOAN ELIGIBILITY
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Find out how much you can borrow and view real matched bank offers in seconds without impacting your credit score.
          </p>
        </div>

        {/* Subtle Light Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Employment Type Pills */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  1. Employment Profile
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Salaried", "Self-Employed", "Business Owner"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setEmployment(type)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                        employment === type
                          ? "bg-[#0068A8] text-white shadow-sm"
                          : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Loan Type Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  2. Select Desired Loan Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Personal Loan", "Home Loan", "Business Loan", "Mortgage Loan"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setLoanType(cat)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer text-center ${
                        loanType === cat
                          ? "bg-[#009045] text-white shadow-sm"
                          : "bg-slate-50 text-slate-700 border border-slate-200/80 hover:bg-slate-100"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Net Income Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    3. Net Monthly Income (In-Hand)
                  </label>
                  <span className="text-base font-extrabold text-[#0068A8] bg-[#EBF5FB] px-3 py-1 rounded-lg border border-[#0068A8]/25">
                    ₹{monthlyIncome.toLocaleString("en-IN")} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="500000"
                  step="5000"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-medium">
                  <span>₹20,000</span>
                  <span>₹2,50,000</span>
                  <span>₹5,00,000+</span>
                </div>
              </div>

              {/* Existing EMIs Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    4. Current Monthly EMI Obligations
                  </label>
                  <span className="text-sm font-bold text-slate-700">
                    ₹{existingEmi.toLocaleString("en-IN")} / mo
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="150000"
                  step="2500"
                  value={existingEmi}
                  onChange={(e) => setExistingEmi(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
              </div>

            </div>

            {/* Results Card (5 cols) - Subtle Light Container */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#EBF5FB]/90 via-white to-[#EBF8F0]/60 rounded-2xl p-6 sm:p-8 border border-[#0068A8]/25 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase text-[#0068A8] mb-2">
                  <span>Estimated Loan Eligibility</span>
                  <span className="px-2 py-0.5 rounded bg-[#EBF5FB] text-[#0068A8] border border-[#0068A8]/20 text-[10px]">
                    Instant Match
                  </span>
                </div>

                <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  ₹{maxEligibleAmount.toLocaleString("en-IN")}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Based on your {employment} profile & monthly net surplus.
                </p>

                {/* Top Matched Banks */}
                <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Top 3 Matched Bank Offers:
                  </span>
                  {matchedBanks.map((b) => (
                    <div
                      key={b.name}
                      className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-center justify-between text-xs shadow-xs"
                    >
                      <div>
                        <div className="font-bold text-slate-800">{b.name}</div>
                        <div className="text-[10px] text-[#009045] font-semibold">{b.tag} • {b.time}</div>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-[#0068A8] text-sm">{b.rate}</span>
                        <span className="text-[10px] text-slate-400 block">p.a.</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-200">
                <button
                  onClick={() => onOpenApply(loanType, maxEligibleAmount.toString())}
                  className="w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Claim Pre-Approved Offers</span>
                  <ArrowRightIcon className="w-4 h-4 text-white" />
                </button>
                <div className="text-[10px] text-center text-slate-500 mt-2 flex items-center justify-center gap-1">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-[#009045]" />
                  <span>No credit inquiry impact • 100% Free consultation</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
