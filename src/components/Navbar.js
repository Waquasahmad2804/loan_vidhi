"use client";

import React, { useState, useEffect } from "react";
import { PhoneIcon, MailIcon, ClockIcon, MenuIcon, CloseIcon, ShieldCheckIcon, SparklesIcon, ArrowRightIcon } from "./Icons";

export default function Navbar({ onOpenApply }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Loan Products", href: "#services" },
    { name: "Eligibility", href: "#eligibility" },
    { name: "EMI Calculator", href: "#emi-calculator" },
    { name: "Compare", href: "#comparison" },
    { name: "Why Us", href: "#why-us" },
    { name: "Process", href: "#how-it-works" },
    { name: "Documents", href: "#documents" },
    { name: "Reviews", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Bar - Subtle Light Shade for a Fresh Clean Aesthetic */}
      <div className="bg-slate-100/95 text-slate-700 text-xs py-2 px-4 sm:px-8 border-b border-slate-200/90 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          
          {/* Left: Contact Info + Live status */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-6 text-[11px] sm:text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
              <span className="text-[#009045] font-bold tracking-wide uppercase text-[10px]">
                Instant Approval Desk Online
              </span>
            </div>

            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 hover:text-[#0068A8] transition-colors font-semibold text-slate-700"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#0068A8]" />
              <span>+91 98765 43210</span>
            </a>

            <a
              href="mailto:contact@loanvidhi.com"
              className="hidden lg:flex items-center gap-1.5 hover:text-[#0068A8] transition-colors font-medium text-slate-600"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#0068A8]" />
              <span>contact@loanvidhi.com</span>
            </a>
          </div>

          {/* Right: Regulatory Badges */}
          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-[#009045]" />
              <span>50+ RBI Registered Banking Partners</span>
            </div>
            <div className="hidden sm:flex items-center gap-1 text-slate-600 pl-3 border-l border-slate-300">
              <span className="text-[#DE1E4F] font-bold">0% Advance Fees</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main Clean Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm py-1.5 border-b border-slate-200/80"
            : "bg-white py-2 border-b border-slate-100"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center group shrink-0">
            <img
              src="/logo_final.png"
              alt="Loan Vidhi"
              className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-1.5 2xl:px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap text-black hover:text-black rounded-lg hover:bg-slate-100/80 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2 2xl:gap-3 shrink-0">
            <a
              href="#eligibility"
              className="px-2.5 2xl:px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-[#0068A8] bg-[#EBF5FB] hover:bg-[#DCEEFB] rounded-xl border border-[#0068A8]/20 transition-colors flex items-center gap-1.5"
            >
              <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F] shrink-0" />
              <span>Check Eligibility</span>
            </a>

            <button
              onClick={() => onOpenApply("General Loan")}
              className="px-3.5 2xl:px-5 py-2.5 text-xs uppercase tracking-wider font-bold whitespace-nowrap text-white bg-[#0068A8] hover:bg-[#005082] rounded-xl shadow-sm hover:shadow transition-all transform active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <span>Apply Online</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-[#0068A8] hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-semibold text-black hover:bg-slate-100/80 hover:text-black transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href="#eligibility"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 text-center text-xs font-bold text-[#0068A8] bg-[#EBF5FB] rounded-xl"
                >
                  Check Loan Eligibility
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenApply("General Loan");
                  }}
                  className="w-full py-3 text-center text-xs uppercase tracking-wider font-bold text-white bg-[#0068A8] rounded-xl shadow-sm"
                >
                  Apply For Loan
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
