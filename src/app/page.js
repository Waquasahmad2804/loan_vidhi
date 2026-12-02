"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PartnerBanks from "@/components/PartnerBanks";
import QuickEligibilityChecker from "@/components/QuickEligibilityChecker";
import AboutSection from "@/components/AboutSection";
import MidBanner from "@/components/MidBanner";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicesSection from "@/components/ServicesSection";
import InsuranceSection from "@/components/InsuranceSection";
import LoanComparisonMatrix from "@/components/LoanComparisonMatrix";
import EmiCalculator from "@/components/EmiCalculator";
import HowItWorks from "@/components/HowItWorks";
import DocumentChecklist from "@/components/DocumentChecklist";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import ContactSection from "@/components/ContactSection";
import ContactModal from "@/components/ContactModal";
import FloatingWidget from "@/components/FloatingWidget";

export default function Home() {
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

  const handleCloseApply = () => {
    setApplyModalOpen(false);
  };

  const handleOpenContact = () => {
    setContactModalOpen(true);
  };

  const handleCloseContact = () => {
    setContactModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafbfc] text-slate-800 selection:bg-[#0068A8] selection:text-white">
      {/* Sticky Subtle & Light Navbar */}
      <Navbar onOpenApply={handleOpenApply} onOpenContact={handleOpenContact} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Subtle, Light Hero Section with 4 Soft Feature Cards */}
        <Hero onOpenApply={handleOpenApply} />

        {/* 50+ Institutional Partner Banks Marquee */}
        <PartnerBanks />

        {/* AI-Powered Quick Loan Eligibility Checker in Light Style */}
        <QuickEligibilityChecker onOpenApply={handleOpenApply} />

        {/* About Loan Vidhi Section (Subtle Light Aesthetic) */}
        <AboutSection onOpenApply={handleOpenApply} />

        {/* Middle Banner (Subtle Light Banner) */}
        <MidBanner onOpenApply={handleOpenApply} />

        {/* Why Choose Us Section (Subtle Teal Tint & 5 Light Benefit Cards) */}
        <WhyChooseUs onOpenApply={handleOpenApply} />

        {/* Our Services / 6 Core Loan Products */}
        <ServicesSection onOpenApply={handleOpenApply} />

        <InsuranceSection onOpenApply={handleOpenApply} />

        {/* Side-by-Side Loan Products Comparison Matrix in Light Style */}
        <LoanComparisonMatrix onOpenApply={handleOpenApply} />

        {/* Smart EMI Calculator with SVG Donut Chart in Light Style */}
        <EmiCalculator onOpenApply={handleOpenApply} />

        {/* 3-Step Process (Idea/Form -> Sanction -> Disbursal) */}
        <HowItWorks onOpenApply={handleOpenApply} />

        {/* Interactive Document Checklist by Borrower Profile */}
        <DocumentChecklist onOpenApply={handleOpenApply} />

        {/* Verified Borrower Testimonials in Soft Light Style */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FaqSection />

        <ContactSection onOpenContact={handleOpenContact} />
      </main>

      {/* Subtle Light Footer */}
      <Footer onOpenApply={handleOpenApply} onOpenContact={handleOpenContact} />

      {/* Interactive 2-Step Application Modal in Light Style */}
      <ApplyModal
        isOpen={applyModalOpen}
        onClose={handleCloseApply}
        defaultLoanType={selectedLoanType}
        prefilledAmount={prefilledAmount}
      />

      <ContactModal isOpen={contactModalOpen} onClose={handleCloseContact} />

      {/* Sticky Floating WhatsApp / Live Advisor Widget */}
      <FloatingWidget onOpenApply={handleOpenApply} />
    </div>
  );
}
