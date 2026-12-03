"use client";

import React from "react";
import {
  ShieldCheckIcon,
  CheckCircleIcon,
  TruckIcon,
  SparklesIcon,
  HomeModernIcon,
  ArrowRightIcon,
} from "./Icons";
import { INSURANCE_PRODUCTS } from "@/data/insuranceProducts";

const ICONS = {
  shield: ShieldCheckIcon,
  check: CheckCircleIcon,
  truck: TruckIcon,
  sparkles: SparklesIcon,
  home: HomeModernIcon,
};

const CARD_STYLES = [
  {
    topBar: "from-[#DE1E4F] to-[#E02050]",
    iconBg: "bg-gradient-to-br from-[#DE1E4F] to-[#C01843] text-white",
    badge: "bg-[#FDF0F3] text-[#DE1E4F] border-[#DE1E4F]/25",
    btn: "bg-gradient-to-r from-[#DE1E4F] to-[#C01843] hover:from-[#C01843] hover:to-[#A31238]",
  },
  {
    topBar: "from-[#009045] to-[#00A854]",
    iconBg: "bg-gradient-to-br from-[#009045] to-[#00A854] text-white",
    badge: "bg-[#EBF8F0] text-[#009045] border-[#009045]/25",
    btn: "bg-gradient-to-r from-[#009045] to-[#00A854] hover:from-[#007A3A] hover:to-[#009045]",
  },
  {
    topBar: "from-[#0068A8] to-[#0080C0]",
    iconBg: "bg-gradient-to-br from-[#0068A8] to-[#0080C0] text-white",
    badge: "bg-[#EBF5FB] text-[#0068A8] border-[#0068A8]/25",
    btn: "bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#005082] hover:to-[#0068A8]",
  },
  {
    topBar: "from-[#FFC000] to-[#E5A000]",
    iconBg: "bg-gradient-to-br from-[#FFC000] to-[#E5A000] text-white",
    badge: "bg-[#FFF9E6] text-[#B37D00] border-[#F7B900]/35",
    btn: "bg-gradient-to-r from-[#E5A000] to-[#C88A00] hover:from-[#C88A00] hover:to-[#A87300]",
  },
  {
    topBar: "from-[#0080C0] to-[#0068A8]",
    iconBg: "bg-gradient-to-br from-[#0080C0] to-[#0068A8] text-white",
    badge: "bg-[#EBF5FB] text-[#0060A0] border-[#0080C0]/25",
    btn: "bg-gradient-to-r from-[#0080C0] to-[#0068A8] hover:from-[#0068A8] hover:to-[#005082]",
  },
];

export default function InsuranceSection({ onOpenApply }) {
  return (
    <section
      id="insurance"
      className="py-10 lg:py-14 bg-gradient-to-b from-[#EBF8F0]/40 via-white to-slate-50 relative overflow-hidden border-t border-[#009045]/15"
    >
      <div className="absolute top-0 right-0 w-72 h-72 bg-teal-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EBF8F0] text-[#009045] text-xs font-bold uppercase tracking-widest mb-2 border border-[#009045]/25 shadow-2xs">
            <ShieldCheckIcon className="w-3.5 h-3.5" />
            Protection Plans
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            INSURANCE SOLUTIONS
          </h2>
          <p className="mt-2 text-slate-600 text-base sm:text-lg">
            Same trusted Loan Vidhi desk — compare and choose life, health, motor, travel, and home insurance from leading insurers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {INSURANCE_PRODUCTS.map((product, index) => {
            const Icon = ICONS[product.iconKey];
            const style = CARD_STYLES[index % CARD_STYLES.length];
            return (
              <article
                key={product.id}
                id={`insurance-${product.id}`}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className={`h-1 bg-gradient-to-r ${style.topBar}`} />
                <div className="p-5 flex flex-col flex-1">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 shadow-md ${style.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-1">{product.name}</h3>
                  <p className="text-xs text-slate-600 mb-3 leading-relaxed">{product.tagline}</p>
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md border mb-4 ${style.badge}`}>
                    {product.highlight}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenApply?.(product.name)}
                    className={`mt-auto w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-all ${style.btn}`}
                  >
                    Get Quote
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}