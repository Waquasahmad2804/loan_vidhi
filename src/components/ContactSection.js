"use client";

import React, { useEffect, useRef, useState } from "react";
import { PhoneIcon, MailIcon, MapPinIcon, ClockIcon, ArrowRightIcon } from "./Icons";

const OFFICE_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "147 Aambagan Road, Sakchi, Jamshedpur - 831001, Jharkhand, India"
)}`;

export default function ContactSection({ onOpenContact }) {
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
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="pt-6 pb-8 lg:pt-7 lg:pb-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-[#F3F8FC]/80 to-white border-t border-slate-200/60 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-6 lg:mb-7 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-[#0068A8] mb-2">
            Get in touch
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Contact Us</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto font-medium">
            Questions about loans, insurance, or your application? Reach our Jamshedpur desk by phone, email, or send us
            a message — we&apos;ll get back to you promptly.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch transition-all duration-700 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#EBF5FB] flex items-center justify-center shrink-0">
                <PhoneIcon className="w-5 h-5 text-[#0068A8]" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</p>
                <a href="tel:+919934150500" className="text-sm font-bold text-slate-800 hover:text-[#0068A8] transition-colors">
                  +91-99341-50500
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FDF0F3] flex items-center justify-center shrink-0">
                <MailIcon className="w-5 h-5 text-[#DE1E4F]" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Email</p>
                <a
                  href="mailto:info@loanvidhi.com"
                  className="text-sm font-bold text-slate-800 hover:text-[#DE1E4F] transition-colors"
                >
                  info@loanvidhi.com
                </a>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#FFF9E6] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5 text-[#B37D00]" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Registered Office</p>
                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block text-sm font-semibold text-slate-800 hover:text-[#0068A8] leading-snug underline-offset-2 hover:underline"
                >
                  147 Aambagan Road, Sakchi
                  <br />
                  Jamshedpur – 831001
                  <br />
                  Jharkhand, India
                </a>
                <p className="mt-1.5 text-xs text-slate-500 leading-snug">
                  Vidi Meth Digital Services (OPC) Pvt. Ltd.
                  <br />
                  CIN: U52100JH2017OPC009718
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#EBF8F0] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5 text-[#009045]" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Hours</p>
                <p className="text-sm font-semibold text-slate-800">Monday – Saturday, 9:30 AM – 7:00 PM</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-3xl border border-slate-200/90 bg-gradient-to-br from-[#EBF5FB]/60 via-white to-[#EBF8F0]/40 p-6 sm:p-8 shadow-sm flex flex-col justify-center">
              <h3 className="text-base font-black text-slate-900 mb-2">Send us a message</h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Use the form to share your email, subject, and message. It goes straight to our team inbox so a
                counsellor can reply to you.
              </p>
              <button
                type="button"
                onClick={() => onOpenContact?.()}
                className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#00568C] hover:to-[#0068A8] shadow-md shadow-[#0068A8]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <MailIcon className="w-4 h-4" />
                <span>Open contact form</span>
                <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}