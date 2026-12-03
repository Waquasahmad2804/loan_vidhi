"use client";

import React, { useState, useEffect, useMemo } from "react";
import { CloseIcon, ShieldCheckIcon, CheckCircleIcon, ArrowRightIcon, LockClosedIcon } from "./Icons";
import { notifyQuery } from "@/lib/notifyQuery";
import {
  INSURANCE_PRODUCTS,
  isInsuranceProduct,
  INSURANCE_DETAIL_OPTIONS,
} from "@/data/insuranceProducts";

const LOAN_TYPES = [
  "Personal Loan",
  "Home Loan",
  "Business Loan",
  "Mortgage / Property Loan",
  "Education Loan",
  "Vehicle / Auto Loan",
  "Doctor & CA Professional Loan",
];

function defaultCoverAmount(typeName) {
  switch (typeName) {
    case "Life Insurance":
      return "1000000";
    case "Health Insurance":
      return "500000";
    case "Motor Insurance":
      return "300000";
    case "Travel Insurance":
      return "50000";
    case "Home Insurance":
      return "1000000";
    default:
      return "500000";
  }
}

export default function ApplyModal({ isOpen, onClose, defaultLoanType = "Personal Loan", prefilledAmount }) {
  const initialMode = isInsuranceProduct(defaultLoanType) ? "insurance" : "loan";

  const [mode, setMode] = useState(initialMode);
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
  const initialInsuranceType = isInsuranceProduct(defaultLoanType) ? defaultLoanType : "Life Insurance";
  const [insuranceData, setInsuranceData] = useState({
    insuranceType: initialInsuranceType,
    coverAmount: defaultCoverAmount(initialInsuranceType),
    coverDetail: INSURANCE_DETAIL_OPTIONS[initialInsuranceType]?.default ?? "Term plan",
  });

  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const detailConfig = useMemo(
    () => INSURANCE_DETAIL_OPTIONS[insuranceData.insuranceType],
    [insuranceData.insuranceType]
  );

  useEffect(() => {
    if (!isOpen) return;
    const insurance = isInsuranceProduct(defaultLoanType);
    setMode(insurance ? "insurance" : "loan");
    if (insurance) {
      setInsuranceData({
        insuranceType: defaultLoanType,
        coverAmount: defaultCoverAmount(defaultLoanType),
        coverDetail: INSURANCE_DETAIL_OPTIONS[defaultLoanType]?.default ?? "Term plan",
      });
    } else if (defaultLoanType) {
      setFormData((prev) => ({
        ...prev,
        loanType: defaultLoanType,
        ...(prefilledAmount ? { amount: prefilledAmount } : {}),
      }));
    }
  }, [defaultLoanType, prefilledAmount, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      setStep(1);
      setSubmitError("");
      setIsSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const isInsurance = mode === "insurance";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInsuranceChange = (e) => {
    const { name, value } = e.target;
    if (name === "insuranceType") {
      setInsuranceData({
        insuranceType: value,
        coverAmount: defaultCoverAmount(value),
        coverDetail: INSURANCE_DETAIL_OPTIONS[value]?.default ?? "",
      });
      return;
    }
    setInsuranceData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    const randomId = (isInsurance ? "LV-INS-" : "LV-") + Math.floor(100000 + Math.random() * 900000);
    setIsSubmitting(true);
    try {
      if (isInsurance) {
        await notifyQuery({
          type: "insurance_quote",
          applicationId: randomId,
          ...insuranceData,
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          city: formData.city,
        });
      } else {
        await notifyQuery({
          type: "loan_application",
          applicationId: randomId,
          ...formData,
        });
      }
      setApplicationId(randomId);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || "Could not submit your request. Please try again or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const productLabel = isInsurance ? insuranceData.insuranceType : formData.loanType;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/40 backdrop-blur-sm overflow-y-auto overscroll-contain">
      <div className="relative w-full max-w-lg min-w-0 my-auto bg-white rounded-3xl shadow-xl border border-slate-200 max-h-[calc(100dvh-2rem)] flex flex-col">
        <div className="bg-slate-50 p-4 sm:p-6 text-slate-900 flex items-start justify-between gap-3 border-b border-slate-200/80 shrink-0">
          <div className="min-w-0 flex-1">
            <div
              className={`flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mb-1 ${
                isInsurance ? "text-[#009045]" : "text-[#0068A8]"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse shrink-0" />
              <span className="truncate">
                {isInsurance ? "Loan Vidhi Insurance Desk" : "Loan Vidhi Application Desk"}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              {isInsurance ? "Insurance Quote Request" : "Fast Loan Application"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer shrink-0"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {!submitted && (
          <div className="bg-slate-50/50 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 text-[10px] sm:text-xs font-semibold text-slate-400 border-b border-slate-100 shrink-0">
            <span className={step >= 1 ? "text-[#0068A8] font-bold" : ""}>
              1. {isInsurance ? "Plan details" : "Loan requirements"} {step === 1 ? "●" : "✓"}
            </span>
            <span className="text-slate-200">———</span>
            <span className={step >= 2 ? "text-[#0068A8] font-bold" : ""}>
              2. Your contact {step === 2 ? "●" : ""}
            </span>
          </div>
        )}

        <div className="p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden min-w-0 flex-1">
          {submitted ? (
            <div className="text-center py-2 sm:py-4 min-w-0">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border shadow-2xs ${
                  isInsurance ? "bg-[#EBF8F0] text-[#009045] border-[#009045]/25" : "bg-emerald-50 text-emerald-600 border-emerald-200"
                }`}
              >
                <CheckCircleIcon className="w-10 h-10" />
              </div>
              <h4 className="text-lg sm:text-xl font-black text-slate-900 leading-tight px-1">
                {isInsurance ? "Quote Request Received!" : "Application Received!"}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2 px-1 break-words">
                Thank you, <span className="font-bold text-slate-900">{formData.name}</span>! Our counsellor will get
                back to you shortly.
              </p>

              <div className="mt-5 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-3 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-0.5 text-xs min-w-0">
                  <span className="text-slate-500 shrink-0">Reference ID:</span>
                  <span className="font-mono font-black text-sky-700 text-sm break-all sm:text-right">{applicationId}</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-0.5 text-xs min-w-0">
                  <span className="text-slate-500 shrink-0">Product:</span>
                  <span className="font-bold text-slate-800 break-words sm:text-right sm:max-w-[58%]">{productLabel}</span>
                </div>
                {isInsurance ? (
                  <>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-0.5 text-xs">
                      <span className="text-slate-500 shrink-0">Cover amount:</span>
                      <span className="font-black text-sky-800 text-sm sm:text-right">
                        ₹{Number(insuranceData.coverAmount).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-0.5 text-xs min-w-0">
                      <span className="text-slate-500 shrink-0">{detailConfig?.label ?? "Detail"}:</span>
                      <span className="font-semibold text-slate-800 sm:text-right break-words">
                        {insuranceData.coverDetail}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-0.5 text-xs">
                      <span className="text-slate-500">Loan amount:</span>
                      <span className="font-black text-sky-800 text-sm">
                        ₹{Number(formData.amount).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-0.5 text-xs">
                      <span className="text-slate-500 shrink-0">Employment:</span>
                      <span className="font-semibold text-slate-800 sm:text-right">{formData.employmentType}</span>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-5 p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-900 flex items-start gap-2.5 text-left min-w-0">
                <ShieldCheckIcon className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span className="break-words min-w-0">
                  A Loan Vidhi counsellor will call you on <strong>{formData.mobile}</strong> to discuss your{" "}
                  {isInsurance ? "insurance" : "loan"} options and next steps.
                </span>
              </div>

              <button
                onClick={onClose}
                className="mt-6 w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Done & Return
              </button>
            </div>
          ) : step === 1 && isInsurance ? (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Insurance plan *
                </label>
                <select
                  name="insuranceType"
                  value={insuranceData.insuranceType}
                  onChange={handleInsuranceChange}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#009045]/30 focus:border-[#009045] outline-none bg-white font-medium text-slate-800"
                >
                  {INSURANCE_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Approx. sum insured / cover (₹) *
                </label>
                <input
                  type="number"
                  min="10000"
                  step="10000"
                  required
                  name="coverAmount"
                  value={insuranceData.coverAmount}
                  onChange={handleInsuranceChange}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#009045]/30 focus:border-[#009045] outline-none font-bold text-slate-900"
                />
              </div>

              {detailConfig ? (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    {detailConfig.label} *
                  </label>
                  <select
                    name="coverDetail"
                    required
                    value={insuranceData.coverDetail}
                    onChange={handleInsuranceChange}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#009045]/30 focus:border-[#009045] outline-none bg-white font-medium text-slate-800"
                  >
                    {detailConfig.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              <motionAffordance />
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#009045] hover:bg-[#007A3A] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to step 2</span>
                  <ArrowRightIcon className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          ) : step === 1 ? (
            <form onSubmit={handleNext} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Select loan category *
                </label>
                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none bg-white font-medium text-slate-800"
                >
                  {LOAN_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                  Required loan amount (₹) *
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
                    Employment type
                  </label>
                  <select
                    name="employmentType"
                    value={formData.employmentType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none bg-white font-medium text-slate-800"
                  >
                    <option value="Salaried">Salaried employee</option>
                    <option value="Self-Employed">Self-employed</option>
                    <option value="Business Owner">Business owner / MSME</option>
                    <option value="Doctor / CA">Doctor / CA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Monthly net income (₹) *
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
                  <span>Continue to step 2</span>
                  <ArrowRightIcon className="w-4 h-4 text-white" />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="As per ID proof"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    Mobile number *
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
                    Email address *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Jamshedpur"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none font-medium text-slate-800"
                  />
                </div>
              </div>

              {submitError ? (
                <p className="text-xs text-center text-[#DE1E4F] font-semibold px-1">{submitError}</p>
              ) : null}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={isSubmitting}
                  className="w-1/3 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-2/3 py-3.5 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 ${
                    isInsurance ? "bg-[#009045] hover:bg-[#007A3A]" : "bg-sky-600 hover:bg-sky-700"
                  }`}
                >
                  <span>{isSubmitting ? "Submitting…" : isInsurance ? "Request quote" : "Submit application"}</span>
                  {!isSubmitting && <ArrowRightIcon className="w-4 h-4 text-white" />}
                </button>
              </div>

              <p className="text-[11px] text-center text-slate-400 mt-2 flex items-center justify-center gap-1.5">
                <LockClosedIcon className="w-3.5 h-3.5 text-teal-600" />
                <span>256-bit encrypted • Zero spam guarantee</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function motionAffordance() {
  return (
    <p className="text-[11px] text-slate-500 leading-relaxed">
      No payment now — share basic details and a counsellor will compare plans from leading insurers and call you back.
    </p>
  );
}