"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PhoneIcon, MailIcon, ClockIcon, MapPinIcon, ShieldCheckIcon, CheckCircleIcon, ArrowRightIcon } from "./Icons";

const OFFICE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "147 Aambagan Road, Sakchi, Jamshedpur - 831001, Jharkhand, India"
)}`;
import { notifyQuery } from "@/lib/notifyQuery";

export default function Footer({ onOpenApply, onOpenContact }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setSubscribeError("");
    setIsSubscribing(true);
    try {
      await notifyQuery({
        type: "newsletter",
        email: trimmed,
        source: "Footer newsletter",
      });
      setSubscribed(true);
      setEmail("");
    } catch (err) {
      setSubscribeError(err.message || "Could not subscribe. Please try again.");
    } finally {
      setIsSubscribing(false);
    }
  };

  const quickLinks = [
    { name: "Home", href: "/#hero" },
    { name: "About Us", href: "/#about" },
    { name: "Why Choose Us", href: "/#why-us" },
    { name: "Loan Services", href: "/#services" },
    { name: "Insurance", href: "/#insurance" },
    { name: "EMI Calculator", href: "/#emi-calculator" },
    { name: "How We Work", href: "/#how-it-works" },
    { name: "Customer Reviews", href: "/#testimonials" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact Us", href: "/#contact", isContact: true },
  ];

  const loanServices = [
    { name: "Personal Loan", type: "Personal Loan" },
    { name: "Business Loan", type: "Business Loan" },
    { name: "Home Loan", type: "Home Loan" },
    { name: "Mortgage / Property Loan", type: "Mortgage / Property Loan" },
    { name: "Education Loan", type: "Education Loan" },
    { name: "Vehicle / Auto Loan", type: "Vehicle / Auto Loan" },
    { name: "Doctor & CA Professional Loan", type: "Doctor & CA Professional Loan" },
  ];

  return (
    <footer className="bg-slate-100/95 text-slate-600 text-sm relative border-t border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Column 1: About Loan Vidhi (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block group">
              <img
                src="/logo_final.png"
                alt="Loan Vidhi"
                className="h-24 w-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
              />
            </Link>

            <p className="text-xs leading-relaxed text-slate-600 pr-4 font-normal">
              Loan Vidhi is an authorized digital lending aggregator partnering with 50+ leading banks and NBFCs across India. We deliver transparent, fast, and lowest-interest financing to empower your personal and business aspirations.
            </p>

            <div className="pt-2 space-y-2 text-xs">
              <div className="flex items-start gap-2.5">
                <PhoneIcon className="w-4 h-4 text-[#0068A8] shrink-0 mt-0.5" />
                <a
                  href="tel:+919934150500"
                  className="text-slate-800 font-semibold hover:text-[#0068A8] transition-colors"
                >
                  +91-99341-50500
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MailIcon className="w-4 h-4 text-[#DE1E4F] shrink-0 mt-0.5" />
                <a
                  href="mailto:info@loanvidhi.com"
                  className="text-slate-700 hover:text-[#DE1E4F] transition-colors"
                >
                  info@loanvidhi.com
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPinIcon className="w-4 h-4 text-[#F7B900] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                    Registered Office
                  </p>
                  <a
                    href={OFFICE_MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-slate-800 font-semibold hover:text-[#0068A8] transition-colors leading-relaxed underline-offset-2 hover:underline"
                    title="Open in Google Maps"
                  >
                    147 Aambagan Road, Sakchi
                    <br />
                    Jamshedpur – 831001
                    <br />
                    Jharkhand, India
                  </a>
                  <p className="mt-1 text-[11px] text-slate-500 leading-relaxed">
                    Vidi Meth Digital Services (OPC) Pvt. Ltd.
                    <br />
                    CIN: U52100JH2017OPC009718
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ClockIcon className="w-4 h-4 text-[#009045] shrink-0 mt-0.5" />
                <span className="text-slate-600">Monday – Saturday: 9:30 AM – 7:00 PM</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  {link.isContact ? (
                    <button
                      type="button"
                      onClick={() => onOpenContact?.()}
                      className="text-slate-600 hover:text-[#0068A8] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      <span>›</span> {link.name}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-slate-600 hover:text-[#0068A8] transition-colors flex items-center gap-1.5"
                    >
                      <span>›</span> {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Loan Services (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Loan Products
            </h4>
            <ul className="space-y-2 text-xs">
              {loanServices.map((srv) => (
                <li key={srv.name}>
                  <button
                    onClick={() => onOpenApply(srv.type)}
                    className="text-slate-600 hover:text-[#0068A8] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                  >
                    <span>›</span> {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter & Security (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Stay Informed
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Subscribe to get latest updates on RBI repo rate changes, loan interest rate drops, and smart personal finance tips.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#EBF8F0] border border-[#009045]/25 rounded-xl text-[#009045] text-xs flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#009045] shrink-0" />
                <span>Thank you for subscribing to Loan Vidhi updates!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    disabled={isSubscribing}
                    className="w-full px-3 py-2 text-xs rounded-l-xl bg-white border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0068A8] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="px-4 py-2 bg-[#0068A8] hover:bg-[#005082] text-white font-bold text-xs rounded-r-xl transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {isSubscribing ? "…" : "Join"}
                  </button>
                </div>
                {subscribeError && (
                  <p className="text-[11px] text-[#DE1E4F] font-medium">{subscribeError}</p>
                )}
              </form>
            )}

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheckIcon className="w-4 h-4 text-[#009045] shrink-0" />
              <span>256-Bit SSL Encrypted & RBI Compliant</span>
            </div>
          </div>

        </div>

        {/* Regulatory Disclaimer */}
        <div className="mt-12 pt-8 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
          <p>
            <strong>Disclaimer:</strong> Loan Vidhi is a digital loan facilitator and comparison platform. We are not a bank or non-banking financial company (NBFC) and do not directly lend money. All loan approvals, sanctions, disbursements, interest rates, processing fees, and tenures are subject to the sole discretion and underwriting policies of our partner banks and RBI-registered NBFCs. We do not charge any advance fees from customers.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Copyright © 2026 Vidi Meth Digital Services (OPC) Private Limited. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/privacy-policy" className="hover:text-slate-800 transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-slate-800 transition-colors">
              Terms and Conditions
            </Link>
            <span>•</span>
            <Link href="/disclaimer" className="hover:text-slate-800 transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
