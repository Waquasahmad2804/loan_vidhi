"use client";

import React, { useState, useEffect, useRef } from "react";
import { CheckCircleIcon, FileTextIcon, ShieldCheckIcon, ArrowRightIcon } from "./Icons";

export default function DocumentChecklist({ onOpenApply }) {
  const [activeTab, setActiveTab] = useState("salaried");
  const [activeDocIndex, setActiveDocIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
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

  const categories = {
    salaried: {
      title: "Salaried Individuals",
      subtitle: "For corporate, MNC, PSU & private sector employees",
      docs: [
        { name: "PAN Card", desc: "Mandatory primary identity proof for KYC" },
        { name: "Aadhaar Card / Passport", desc: "Current address verification (DigiLocker supported)" },
        { name: "Latest 3 Months' Salary Slips", desc: "Showing gross salary and statutory deductions" },
        { name: "Last 6 Months' Bank Statements", desc: "Salary account statement in official PDF format" },
        { name: "Form 16 or Latest ITR", desc: "Past 1 year tax return documentation" },
      ],
      turnaround: "Fast-Track Approval: 15-30 Mins",
    },
    selfEmployed: {
      title: "Self-Employed & MSME Owners",
      subtitle: "For business owners, traders, manufacturers & proprietors",
      docs: [
        { name: "PAN Card & Aadhaar", desc: "Individual and entity PAN card" },
        { name: "Business Registration Proof", desc: "GST Certificate, Udyam Aadhaar, or Trade License" },
        { name: "Last 2 Years ITR & Audit Reports", desc: "Computation of Income, Balance Sheet & P&L certified by CA" },
        { name: "Last 12 Months' Bank Statement", desc: "Primary current account banking statement" },
        { name: "GST Returns (Last 12 Months)", desc: "GSTR-3B filings to verify continuous turnover" },
      ],
      turnaround: "Fast-Track Approval: 24-48 Hours",
    },
    homeLoan: {
      title: "Home Loan & Mortgage Property",
      subtitle: "For purchasing flats, villas, plots, or loan against property",
      docs: [
        { name: "Standard KYC & Income Docs", desc: "PAN, Aadhaar, Salary Slips / ITR as applicable" },
        { name: "Agreement to Sale / Allotment Letter", desc: "Executed buyer agreement with registered builder" },
        { name: "Chain of Title Deeds", desc: "Previous title deeds dating back 13-30 years" },
        { name: "Approved Building Sanction Plan", desc: "Municipal corporation approved layout plan" },
        { name: "NOC & Property Tax Receipts", desc: "Latest society NOC and property tax clearance" },
      ],
      turnaround: "Legal & Technical Sanction: 3-5 Working Days",
    },
    professional: {
      title: "Doctors & Chartered Accountants",
      subtitle: "Special fast-track financing programs with zero collateral",
      docs: [
        { name: "KYC Documents", desc: "PAN Card & Aadhaar Card" },
        { name: "Professional Qualification Degree", desc: "MBBS/MD certificate or ICAI Membership Certificate" },
        { name: "Medical Council / ICAI Registration", desc: "Proof of active license to practice" },
        { name: "Last 6 Months' Bank Statements", desc: "Clinic / consulting firm bank account statements" },
        { name: "Past 1 Year ITR", desc: "Tax filings with computation" },
      ],
      turnaround: "Priority Sanction: Under 2 Hours",
    },
  };

  const tabs = [
    { id: "salaried", label: "Salaried Employees" },
    { id: "selfEmployed", label: "Self-Employed / MSME" },
    { id: "homeLoan", label: "Home & Property" },
    { id: "professional", label: "Doctors & CAs" },
  ];

  const current = categories[activeTab];
  const docsLength = current.docs.length;

  useEffect(() => {
    if (!isVisible || isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveDocIndex((prev) => (prev + 1) % docsLength);
    }, 2200);
    return () => clearInterval(timer);
  }, [isVisible, isPaused, docsLength]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveDocIndex(0);
  };

  return (
    <section
      ref={sectionRef}
      id="documents"
      className="pt-6 pb-8 lg:pt-8 lg:pb-10 bg-white relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-16 left-1/4 w-80 h-80 bg-teal-100/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-80 h-80 bg-sky-100/35 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-8 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF8F0] text-[#009045] text-xs font-bold uppercase tracking-widest mb-2 border border-[#009045]/25 shadow-2xs">
            <FileTextIcon className="w-3.5 h-3.5 text-[#009045]" />
            Hassle-Free Documentation
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            DOCUMENT CHECKLIST
          </h2>
          <p className="mt-2 text-slate-600 text-base sm:text-lg">
            100% digital upload. Select your borrower category to see the simple paperwork required.
          </p>

          {/* Category Tabs in Subtle Light Style */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-[#0068A8] to-[#0080C0] text-white shadow-md shadow-[#0068A8]/20 ring-2 ring-[#0068A8]/20"
                    : "bg-slate-50 text-slate-700 hover:bg-[#EBF5FB] hover:text-[#0068A8] hover:border-[#0068A8]/25 border border-slate-200/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Elevated Checklist Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`relative overflow-hidden bg-slate-50/85 backdrop-blur-xs rounded-3xl p-5 sm:p-8 border border-slate-200/90 shadow-md shadow-slate-200/50 max-w-4xl mx-auto transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Top Gradient Accent Bar */}
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0068A8] via-[#009045] to-[#FFC000]" />
          <div className="pointer-events-none -right-12 -top-12 absolute w-40 h-40 rounded-full bg-[#0080C0]/15 blur-2xl" />

          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200/80 gap-3">
            <div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {current.subtitle}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF8F0] text-[#009045] border border-[#009045]/25 text-xs font-bold shrink-0 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
              <span>{current.turnaround}</span>
            </span>
          </div>

          {/* Document list with smooth tab-switch & step highlight */}
          <div key={activeTab} className="relative space-y-3.5 mb-8">
            {current.docs.map((doc, idx) => {
              const isActive = activeDocIndex === idx;
              return (
                <div
                  key={doc.name}
                  style={{ animationDelay: `${idx * 65}ms` }}
                  className="animate-fade-slide-down"
                >
                  <div
                    onMouseEnter={() => setActiveDocIndex(idx)}
                    className={`relative overflow-hidden p-4 rounded-2xl bg-white border flex items-center justify-between gap-4 transition-all duration-300 group cursor-default ${
                      isActive
                        ? "border-[#0068A8]/40 shadow-md shadow-[#0068A8]/10 translate-x-1"
                        : "border-slate-200/70 shadow-2xs hover:border-[#0068A8]/30 hover:translate-x-1"
                    }`}
                  >
                  {/* Left Active Accent Strip */}
                  <div
                    className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0068A8] to-[#009045] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white border-transparent scale-110 ring-4 ring-[#0068A8]/15 shadow-sm"
                          : "bg-[#EBF5FB] text-[#0068A8] border-[#0068A8]/20 group-hover:bg-[#0068A8] group-hover:text-white group-hover:scale-105"
                      }`}
                    >
                      0{idx + 1}
                    </div>
                    <div>
                      <h4
                        className={`font-bold text-sm transition-colors duration-200 ${
                          isActive ? "text-[#0068A8]" : "text-slate-800 group-hover:text-[#0068A8]"
                        }`}
                      >
                        {doc.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {doc.desc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5">
                    <CheckCircleIcon
                      className={`w-4 h-4 transition-all duration-300 ${
                        isActive
                          ? "text-[#009045] scale-110"
                          : "text-slate-300 group-hover:text-[#009045]"
                      }`}
                    />
                  </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom callout */}
          <div className="relative pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheckIcon className="w-4 h-4 text-[#009045] shrink-0" />
              <span>DigiLocker integrated for instant 1-click Aadhaar & PAN verification.</span>
            </div>

            <button
              onClick={() => onOpenApply(current.title)}
              className="group/btn relative overflow-hidden w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md shadow-[#0068A8]/20 hover:shadow-lg hover:shadow-[#0068A8]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <span className="relative">Apply With These Documents</span>
              <ArrowRightIcon className="relative w-3.5 h-3.5 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
