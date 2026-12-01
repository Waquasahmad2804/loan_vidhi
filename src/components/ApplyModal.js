"use client";

import React, { useState, useEffect } from "react";
import { CloseIcon, ShieldCheckIcon, CheckCircleIcon, SparklesIcon, ArrowRightIcon, LockClosedIcon } from "./Icons";

export default function ApplyModal({ isOpen, onClose, defaultLoanType = "Personal Loan", prefilledAmount }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    loanType: defaultLoanType || "Personal Loan",
    amount: prefilledAmount || "500000",
    employmentType: "Salaried",
    monthlyIncome: "60000",
    name: "",
    mobile: "",
    email: "",
    city: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  useEffect(() => {
    if (defaultLoanType) {
      setFormData((prev) => ({ ...prev, loanType: defaultLoanType }));
    }
    if (prefilledAmount) {
      setFormData((prev) => ({ ...prev, amount: prefilledAmount }));
    }
  }, [defaultLoanType, prefilledAmount]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setStep(1);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomId = "LV-" + Math.floor(100000 + Math.random() * 900000);
    setApplicationId(randomId);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        {/* Header Ribbon - Subtle & Light */}
        <div className="bg-slate-50 p-6 text-slate-900 flex items-center justify-between border-b border-slate-200/80">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0068A8] mb-1">
              <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
              <span>Instant Digital Sanction Desk</span>
            </div>
            <h3 className="text-xl font-extrabold tracking-tight text-slate-900">Fast Loan Application</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar (if not submitted) */}
        {!submitted && (
          <div className="bg-slate-50/50 px-6 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-400 border-b border-slate-100">
            <span className={step >= 1 ? "text-[#0068A8] font-bold" : ""}>
              1. Loan Requirements {step === 1 ? "●" : "✓"}
            </span>
            <span className="text-slate-200">———</span>
            <span className={step >= 2 ? "text-[#0068A8] font-bold" : ""}>
              2. Profile & Contact {step === 2 ? "●" : ""}
            </span>
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-2xs">
                <CheckCircleIcon className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-black text-slate-900">Application Approved in Principle!</h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Congratulations <span className="font-bold text-slate-900">{formData.name}</span>! Your pre-qualification has been verified by our automated engine.
              </p>
              
              <div className="mt-5 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Application Reference ID:</span>
                  <span className="font-mono font-black text-sky-700 text-sm">{applicationId}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Loan Product:</span>
                  <span className="font-bold text-slate-800">{formData.loanType}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Loan Amount:</span>
                  <span className="font-black text-sky-800 text-sm">₹{Number(formData.amount).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Assigned Relationship Manager:</span>
                  <span className="font-semibold text-slate-800">Priority Banking Desk</span>
                </div>
              </div>

              <div className="mt-5 p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900 flex items-start gap-2.5 text-left">
                <ShieldCheckIcon className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span>Our senior loan advisor will contact you within <strong>15 minutes</strong> on <strong>{formData.mobile}</strong> to present your matched bank sanction offers.</span>
              </div>

              <button
                onClick={onClose}
                className="mt-6 w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Done & Return
              </button>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Select Loan Category *
                </label>
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none bg-white font-medium text-slate-800"
                >
                  <option value="Personal Loan">Personal Loan (Instant Cash up to ₹40L)</option>
                  <option value="Home Loan">Home Loan (Lowest Rate @ 8.40%)</option>
                  <option value="Business Loan">Business Loan (Working Capital up to ₹5Cr)</option>
                  <option value="Mortgage / Property Loan">Mortgage Loan / LAP (Unlock Property Value)</option>
                  <option value="Education Loan">Education Loan (India & Global Universities)</option>
                  <option value="Vehicle / Auto Loan">Vehicle / Auto Loan (Up to 100% On-Road)</option>
                  <option value="Doctor & CA Professional Loan">Doctor & CA Professional Loan</option>
                  <option value="Life Insurance">Life Insurance</option>
                  <option value="Health Insurance">Health Insurance</option>
                  <option value="Motor Insurance">Motor Insurance</option>
                  <option value="Travel Insurance">Travel Insurance</option>
                  <option value="Home Insurance">Home Insurance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Required Loan Amount (₹) *
                </label>
                <input
                  type="number"
                  min="50000"
                  step="10000"
                  required
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Employment Type
                  </label>
                  <select
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none bg-white font-medium text-slate-800"
                  >
                    <option value="Salaried">Salaried Employee</option>
                    <option value="Self-Employed">Self-Employed Professional</option>
                    <option value="Business Owner">Business Owner / MSME</option>
                    <option value="Doctor / CA">Doctor / CA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Monthly Net Income (₹) *
                  </label>
                  <input
                    type="number"
                    min="15000"
                    step="5000"
                    required
                    name="monthlyIncome"
                    value={formData.monthlyIncome}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-semibold text-slate-900"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Step 2</span>
                  <ArrowRightIcon className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="As per PAN Card"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rahul@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    City / Location *
                  </label>
                  <input
                    type="text"
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Mumbai, Delhi, Bengaluru"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Application</span>
                  <ArrowRightIcon className="w-4 h-4 text-white" />
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400 mt-2 flex items-center justify-center gap-1.5">
                <LockClosedIcon className="w-3.5 h-3.5 text-teal-600" />
                <span>256-Bit SSL Encrypted • Zero Spam Guarantee</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
