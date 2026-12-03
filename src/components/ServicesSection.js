"use client";

import React, { useState, useEffect, useRef } from "react";
import { UserIcon, BuildingIcon, HomeModernIcon, AcademicCapIcon, TruckIcon, BanknotesIcon, ArrowRightIcon, CheckCircleIcon, SparklesIcon } from "./Icons";

export default function ServicesSection({ onOpenApply }) {
  const [activeTab, setActiveTab] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const services = [
    {
      id: "personal",
      category: "personal",
      title: "Personal Loan",
      tagline: "Instant funds for any personal milestone",
      rate: "Starting @ 10.25% p.a.",
      amount: "Up to ₹40 Lakhs",
      tenure: "1 to 5 Years",
      icon: <UserIcon className="w-7 h-7 text-[#0068A8]" />,
      iconBg: "bg-[#EBF5FB] text-[#0068A8] border-[#0068A8]/20",
      topBar: "from-[#0068A8] to-[#0080C0]",
      glowBg: "bg-[#0080C0]/20",
      activeBorder: "border-[#0068A8]/45 shadow-xl shadow-[#0068A8]/12",
      activeRing: "ring-4 ring-[#0068A8]/15",
      dotColor: "bg-[#0068A8]",
      btnClass: "bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8] text-white shadow-[#0068A8]/20 hover:shadow-[#0068A8]/30",
      badgeColor: "bg-[#EBF5FB] text-[#0068A8] border-[#0068A8]/20",
      features: [
        "100% Paperless digital verification",
        "No collateral or security needed",
        "Disbursal in under 24 hours",
        "Use for wedding, travel, medical or debt",
      ],
    },
    {
      id: "business",
      category: "business",
      title: "Business Loan",
      tagline: "Fuel working capital & enterprise expansion",
      rate: "Starting @ 11.20% p.a.",
      amount: "Up to ₹5 Crores",
      tenure: "1 to 7 Years",
      icon: <BuildingIcon className="w-7 h-7 text-[#009045]" />,
      iconBg: "bg-[#EBF8F0] text-[#009045] border-[#009045]/20",
      topBar: "from-[#009045] to-[#00A854]",
      glowBg: "bg-[#009045]/20",
      activeBorder: "border-[#009045]/45 shadow-xl shadow-[#009045]/12",
      activeRing: "ring-4 ring-[#009045]/15",
      dotColor: "bg-[#009045]",
      btnClass: "bg-gradient-to-r from-[#009045] to-[#00A854] hover:from-[#007A3A] hover:to-[#009045] text-white shadow-[#009045]/20 hover:shadow-[#009045]/30",
      badgeColor: "bg-[#EBF8F0] text-[#009045] border-[#009045]/20",
      features: [
        "Collateral-free options up to ₹75 Lakhs",
        "Flexible overdraft & term loan facilities",
        "Minimal balance sheet requirements",
        "Tax benefits on interest paid",
      ],
    },
    {
      id: "home",
      category: "property",
      title: "Home Loan",
      tagline: "Turn your dream house into real address",
      rate: "Starting @ 8.40% p.a.",
      amount: "Up to ₹10 Crores",
      tenure: "Up to 30 Years",
      icon: <HomeModernIcon className="w-7 h-7 text-[#0080C0]" />,
      iconBg: "bg-[#EBF5FB] text-[#0080C0] border-[#0080C0]/20",
      topBar: "from-[#0080C0] to-[#0068A8]",
      glowBg: "bg-[#0080C0]/20",
      activeBorder: "border-[#0080C0]/45 shadow-xl shadow-[#0080C0]/12",
      activeRing: "ring-4 ring-[#0080C0]/15",
      dotColor: "bg-[#0080C0]",
      btnClass: "bg-gradient-to-r from-[#0080C0] to-[#0068A8] hover:from-[#0068A8] hover:to-[#005082] text-white shadow-[#0080C0]/20 hover:shadow-[#0080C0]/30",
      badgeColor: "bg-[#EBF5FB] text-[#0068A8] border-[#0080C0]/20",
      features: [
        "Lowest interest rates in the industry",
        "Pradhan Mantri Awas Yojana (PMAY) support",
        "Balance transfer with top-up options",
        "Zero prepayment penalties on floating rates",
      ],
    },
    {
      id: "mortgage",
      category: "property",
      title: "Mortgage / LAP",
      tagline: "Unlock high-value liquidity from your property",
      rate: "Starting @ 9.00% p.a.",
      amount: "Up to ₹7.5 Crores",
      tenure: "Up to 15 Years",
      icon: <BanknotesIcon className="w-7 h-7 text-[#B37D00]" />,
      iconBg: "bg-[#FFF9E6] text-[#B37D00] border-[#F7B900]/35",
      topBar: "from-[#FFC000] to-[#E5A000]",
      glowBg: "bg-[#FFC000]/25",
      activeBorder: "border-[#F7B900]/60 shadow-xl shadow-[#F7B900]/15",
      activeRing: "ring-4 ring-[#FFC000]/25",
      dotColor: "bg-[#E5A000]",
      btnClass: "bg-gradient-to-r from-[#E5A000] to-[#C88A00] hover:from-[#C88A00] hover:to-[#A87300] text-white shadow-[#E5A000]/20 hover:shadow-[#E5A000]/30",
      badgeColor: "bg-[#FFF9E6] text-[#9A6B00] border-[#F7B900]/30",
      features: [
        "Unlock up to 75% market value of property",
        "Both residential & commercial accepted",
        "Significantly lower EMIs than personal loans",
        "Continue occupying or renting your asset",
      ],
    },
    {
      id: "education",
      category: "education",
      title: "Education Loan",
      tagline: "Empower academic ambitions in India & abroad",
      rate: "Starting @ 9.25% p.a.",
      amount: "Up to ₹1.5 Crores",
      tenure: "Up to 15 Years",
      icon: <AcademicCapIcon className="w-7 h-7 text-[#DE1E4F]" />,
      iconBg: "bg-[#FDF0F3] text-[#DE1E4F] border-[#DE1E4F]/20",
      topBar: "from-[#DE1E4F] to-[#E02050]",
      glowBg: "bg-[#DE1E4F]/20",
      activeBorder: "border-[#DE1E4F]/45 shadow-xl shadow-[#DE1E4F]/12",
      activeRing: "ring-4 ring-[#DE1E4F]/15",
      dotColor: "bg-[#DE1E4F]",
      btnClass: "bg-gradient-to-r from-[#DE1E4F] to-[#C01843] hover:from-[#C01843] hover:to-[#A31238] text-white shadow-[#DE1E4F]/20 hover:shadow-[#DE1E4F]/30",
      badgeColor: "bg-[#FDF0F3] text-[#DE1E4F] border-[#DE1E4F]/20",
      features: [
        "Covers tuition fees, living costs & travel",
        "Moratorium period (pay after completing course)",
        "Tax deduction benefits under Section 80E",
        "Pre-visa sanction letter for global colleges",
      ],
    },
    {
      id: "vehicle",
      category: "vehicle",
      title: "Vehicle / Auto Loan",
      tagline: "Drive away with your dream vehicle today",
      rate: "Starting @ 8.85% p.a.",
      amount: "Up to 100% On-Road",
      tenure: "Up to 7 Years",
      icon: <TruckIcon className="w-7 h-7 text-[#0060A0]" />,
      iconBg: "bg-[#EBF5FB] text-[#0060A0] border-[#0060A0]/20",
      topBar: "from-[#0060A0] to-[#009045]",
      glowBg: "bg-[#0060A0]/20",
      activeBorder: "border-[#0060A0]/45 shadow-xl shadow-[#0060A0]/12",
      activeRing: "ring-4 ring-[#0060A0]/15",
      dotColor: "bg-[#0060A0]",
      btnClass: "bg-gradient-to-r from-[#0060A0] to-[#0068A8] hover:from-[#004E82] hover:to-[#0060A0] text-white shadow-[#0060A0]/20 hover:shadow-[#0060A0]/30",
      badgeColor: "bg-[#EBF5FB] text-[#0060A0] border-[#0060A0]/20",
      features: [
        "Financing for new & pre-owned 4-wheelers",
        "Special rates on Electric Vehicles (EVs)",
        "Instant on-spot sanction letter",
        "Minimal paperwork and instant hypothecation",
      ],
    },
  ];

  const filteredServices =
    activeTab === "all"
      ? services
      : services.filter((s) => s.category === activeTab);

  const filteredCount = filteredServices.length;

  useEffect(() => {
    if (!isVisible || isPaused || filteredCount <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % filteredCount);
    }, 2600);
    return () => clearInterval(timer);
  }, [isVisible, isPaused, filteredCount]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setActiveIndex(0);
  };

  const tabs = [
    { id: "all", label: "All Loans" },
    { id: "personal", label: "Personal Loan" },
    { id: "business", label: "Business Loan" },
    { id: "property", label: "Home & Mortgage" },
    { id: "education", label: "Education Loan" },
    { id: "vehicle", label: "Vehicle Loan" },
  ];

  return (
    <section ref={sectionRef} id="services" className="py-10 lg:py-8 lg:py-10 bg-white relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-24 left-1/4 w-96 h-96 bg-sky-100/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-1/4 w-96 h-96 bg-teal-100/35 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-8 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-widest mb-2 border border-[#0068A8]/20 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            Financing Options For Every Goal
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            OUR SERVICES
          </h2>
          <p className="mt-2 text-slate-600 text-base sm:text-lg leading-relaxed">
            Tailored lending solutions from 50+ partner banks designed to fit your unique financial situation with guaranteed low rates.
          </p>

          {/* Category Filter Tabs in Subtle Light Style */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-95 ${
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

        {/* Services Grid */}
        <div
          key={activeTab}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {filteredServices.map((service, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={service.id}
                style={{ animationDelay: `${idx * 65}ms` }}
                className="animate-fade-slide-down flex"
              >
                <div
                  onMouseEnter={() => setActiveIndex(idx)}
                  style={{ transitionDelay: isVisible ? `${idx * 75}ms` : "0ms" }}
                  className={`w-full bg-white rounded-3xl p-7 border relative overflow-hidden flex flex-col justify-between group cursor-default transition-all duration-500 ease-out ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  } ${
                    isActive
                      ? `-translate-y-2 ${service.activeBorder}`
                      : "border-slate-200/80 shadow-xs hover:-translate-y-2"
                  }`}
                >
                {/* Top Gradient Accent Bar */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${service.topBar} transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Soft Corner Glow */}
                <div
                  className={`pointer-events-none -right-10 -top-10 absolute w-36 h-36 rounded-full ${service.glowBg} blur-2xl transition-opacity duration-500 ${
                    isActive ? "opacity-90" : "opacity-0 group-hover:opacity-90"
                  }`}
                />

                <div className="relative">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-14 h-14 rounded-2xl ${service.iconBg} border flex items-center justify-center shadow-xs transition-all duration-300 ${
                        isActive
                          ? `scale-110 -rotate-3 ${service.activeRing}`
                          : "group-hover:scale-110 group-hover:-rotate-3"
                      }`}
                    >
                      {service.icon}
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border ${service.badgeColor}`}>
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${service.dotColor} ${
                          isActive ? "live-pulse" : ""
                        }`}
                      />
                      <span>{service.rate}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-5 font-medium">
                    {service.tagline}
                  </p>

                  {/* Stat pills */}
                  <div
                    className={`grid grid-cols-2 gap-2 p-3 rounded-xl mb-5 text-xs border transition-colors duration-300 ${
                      isActive
                        ? "bg-slate-50/90 border-slate-200/80"
                        : "bg-slate-50 border-slate-100 group-hover:border-slate-200/80"
                    }`}
                  >
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Max Loan</span>
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">{service.amount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Tenure</span>
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">{service.tenure}</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="space-y-2.5 mb-6">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckCircleIcon
                          className={`w-4 h-4 text-[#009045] shrink-0 transition-transform duration-300 ${
                            isActive ? "scale-110" : "group-hover:scale-110"
                          }`}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <div className="relative pt-4 border-t border-slate-100">
                  <button
                    onClick={() => onOpenApply(service.title)}
                    className={`group/btn relative overflow-hidden w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider ${service.btnClass} shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer`}
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                    <span className="relative">Apply Now</span>
                    <ArrowRightIcon className="relative w-4 h-4 text-white transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
