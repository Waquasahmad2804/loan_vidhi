"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ApplyModal from "./ApplyModal";
import ContactModal from "./ContactModal";
import FloatingWidget from "./FloatingWidget";

const LEGAL_TABS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function LegalPageShell({ title, subtitle, activeHref, children }) {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedLoanType, setSelectedLoanType] = useState("Personal Loan");
  const [prefilledAmount, setPrefilledAmount] = useState("");

  const handleOpenApply = (loanType = "Personal Loan", amount = "") => {
    setSelectedLoanType(loanType);
    if (amount) {
      setPrefilledAmount(amount);
    }
    setApplyModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc] text-slate-800 selection:bg-[#0068A8] selection:text-white">
      <Navbar
        onOpenApply={handleOpenApply}
        onOpenContact={() => setContactModalOpen(true)}
      />

      <main className="flex-1">
        {/* Page Banner */}
        <section className="border-b border-slate-200/80 bg-gradient-to-br from-[#F4F8FB] via-white to-[#F2FAF6]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <Link href="/" className="font-semibold text-[#0068A8] hover:underline">
                Home
              </Link>
              <span>/</span>
              <span>Legal</span>
              <span>/</span>
              <span className="font-semibold text-slate-700">{title}</span>
            </nav>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            ) : null}

            {/* Legal Document Switcher */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LEGAL_TABS.map((tab) => {
                const isActive = tab.href === activeHref;
                return (
                  <Link
                    key={tab.href}
                    href={tab.href}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                      isActive
                        ? "bg-[#0068A8] text-white shadow-sm shadow-[#0068A8]/25"
                        : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Legal Document Content */}
        <section className="py-10 sm:py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <article className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-6 text-sm sm:text-[15px] leading-relaxed text-slate-700">
              {children}
            </article>
          </div>
        </section>
      </main>

      <Footer
        onOpenApply={handleOpenApply}
        onOpenContact={() => setContactModalOpen(true)}
      />

      <ApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        defaultLoanType={selectedLoanType}
        prefilledAmount={prefilledAmount}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      <FloatingWidget onOpenApply={handleOpenApply} />
    </div>
  );
}
