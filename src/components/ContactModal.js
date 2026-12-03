"use client";

import React, { useState, useEffect } from "react";
import { CloseIcon, MailIcon, CheckCircleIcon, LockClosedIcon } from "./Icons";
import { notifyQuery } from "@/lib/notifyQuery";

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setSubmitError("");
      setIsSubmitting(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);
    try {
      await notifyQuery({
        type: "support",
        name: formData.name.trim() || undefined,
        email: formData.email.trim(),
        topic: formData.subject.trim() || "General enquiry",
        message: formData.message.trim(),
        source: "Contact form",
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Could not send your message. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="relative w-full max-w-lg min-w-0 my-auto bg-white rounded-3xl shadow-xl border border-slate-200 max-h-[calc(100dvh-2rem)] flex flex-col">
        <div className="bg-slate-50 p-4 sm:p-6 text-slate-900 flex items-start justify-between gap-3 border-b border-slate-200/80 shrink-0">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 text-[#0068A8] mb-1">
              <MailIcon className="w-5 h-5 shrink-0" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Loan Vidhi Support</span>
            </div>
            <h2 id="contact-modal-title" className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              Contact Us
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium">We typically respond within one business day.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 transition-colors cursor-pointer shrink-0"
            aria-label="Close contact form"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto min-h-0 flex-1">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF8F0] flex items-center justify-center mb-4">
                <CheckCircleIcon className="w-8 h-8 text-[#009045]" />
              </div>
              <h3 className="text-base font-black text-slate-900 mb-2">Message Sent!</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Thank you for reaching out. Our team has received your email and will reply to{" "}
                <strong className="text-slate-800">{formData.email}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full py-3.5 bg-[#0068A8] hover:bg-[#005082] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  placeholder="Optional"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0068A8]/30 focus:border-[#0068A8] outline-none font-medium text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0068A8]/30 focus:border-[#0068A8] outline-none font-medium text-slate-800"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Home loan enquiry"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0068A8]/30 focus:border-[#0068A8] outline-none font-semibold text-slate-900"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#0068A8]/30 focus:border-[#0068A8] outline-none resize-y min-h-[120px] text-slate-800"
                />
              </div>

              {submitError ? (
                <p className="text-xs font-semibold text-[#DE1E4F] bg-[#FDF0F3] border border-[#DE1E4F]/20 rounded-xl px-3 py-2">
                  {submitError}
                </p>
              ) : null}

              <div className="flex items-start gap-2 text-[11px] text-slate-500">
                <LockClosedIcon className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Your details are sent securely to our counsellor desk only — never shared with third parties.</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#00568C] hover:to-[#0068A8] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}