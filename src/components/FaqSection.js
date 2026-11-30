"use client";

import React, { useState, useEffect, useRef } from "react";
import { ChevronDownIcon, SparklesIcon } from "./Icons";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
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

  const faqs = [
    {
      q: "What documents are required to apply for a loan through Loan Vidhi?",
      a: "For salaried applicants: PAN Card, Aadhaar Card, latest 3 months' salary slips, and 6 months' bank statements. For self-employed and business owners: PAN Card, Aadhaar Card, GST returns, 2 years ITR with computation, and 12 months' business bank statement. All documents can be uploaded digitally in under 2 minutes.",
    },
    {
      q: "How fast can I expect loan approval and disbursal?",
      a: "With our digital verification platform, in-principle sanction is delivered within 15 to 30 minutes. Once documents are verified, loan disbursement into your bank account typically takes 24 to 48 hours for personal and business loans, and 3 to 7 working days for home and property mortgage loans.",
    },
    {
      q: "What is the minimum CIBIL/Credit score required?",
      a: "A CIBIL score of 700 and above ensures you get the absolute lowest interest rates and highest loan amounts. However, we also have specialized lending programs with partner NBFCs that cater to applicants with scores between 600 and 700 or first-time borrowers with zero credit history.",
    },
    {
      q: "Does Loan Vidhi charge any upfront or advance consultation fees?",
      a: "No! Loan Vidhi does not charge any upfront or hidden processing fees from borrowers. Our consultation, eligibility matchmaking, and advisor support are 100% free for applicants. Processing fees (if applicable) are standard bank charges deducted directly by the sanctioning bank at disbursal.",
    },
    {
      q: "Can I prepay or foreclose my loan early?",
      a: "Yes! In accordance with RBI guidelines, floating rate home loans and personal loans taken by individuals have 0% prepayment or foreclosure penalties. For fixed rate and business loans, foreclosure policies vary slightly between banks and will be clearly communicated before you sign.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="pt-10 pb-16 lg:pt-12 lg:pb-20 bg-white relative overflow-hidden border-t border-slate-200/70"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute top-12 left-1/4 w-80 h-80 bg-sky-100/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div
          className={`text-center mb-8 sm:mb-10 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF5FB] text-[#0068A8] text-xs font-bold uppercase tracking-widest mb-3 border border-[#0068A8]/20 shadow-2xs">
            <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
            Clear Answers
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Got questions about your loan application? We have all the answers right here.
          </p>
        </div>

        {/* Accordion list with smooth expand/collapse */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.q}
                style={{ transitionDelay: isVisible ? `${index * 80}ms` : "0ms" }}
                className={`group relative rounded-2xl border overflow-hidden transition-all duration-500 ease-out ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                } ${
                  isOpen
                    ? "bg-white border-[#0068A8]/45 shadow-md shadow-[#0068A8]/10"
                    : "bg-slate-50/80 border-slate-200/80 shadow-2xs hover:bg-white hover:border-[#0068A8]/30 hover:-translate-y-0.5 hover:shadow-sm"
                }`}
              >
                {/* Left Gradient Accent Strip */}
                <div
                  className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#0068A8] to-[#009045] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? "bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white border-transparent scale-105 ring-4 ring-[#0068A8]/15 shadow-xs"
                          : "bg-white text-[#0068A8] border-slate-200 group-hover:bg-[#EBF5FB] group-hover:border-[#0068A8]/30"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-bold text-base sm:text-lg transition-colors duration-200 ${
                        isOpen ? "text-[#0060A0]" : "text-slate-800 group-hover:text-[#0068A8]"
                      }`}
                    >
                      {faq.q}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white border-transparent shadow-xs"
                        : "bg-white text-slate-400 border-slate-200 group-hover:border-[#0068A8]/30 group-hover:text-[#0068A8]"
                    }`}
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </div>
                </button>

                {/* Smooth CSS Grid Accordion Body */}
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-3 pl-16 sm:pl-[4.5rem] text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 bg-white">
                      {faq.a}
                    </div>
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
