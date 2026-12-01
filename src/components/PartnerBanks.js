import React from "react";

export default function PartnerBanks() {
  const banks = [
    { name: "HDFC Bank", tag: "Fastest Approval", rate: "10.25%" },
    { name: "State Bank of India", tag: "Lowest Rate", rate: "8.40%" },
    { name: "ICICI Bank", tag: "Instant Disbursal", rate: "10.40%" },
    { name: "Axis Bank", tag: "Minimal Paperwork", rate: "10.49%" },
    { name: "Kotak Mahindra", tag: "Flexible Tenure", rate: "10.99%" },
    { name: "Bajaj Finserv", tag: "Instant Sanction", rate: "11.00%" },
    { name: "Tata Capital", tag: "Zero Prepayment", rate: "10.75%" },
    { name: "Bank of Baroda", tag: "Govt. Subsidies", rate: "8.60%" },
  ];

  const renderBankCard = (bank, keyPrefix) => (
    <div
      key={`${keyPrefix}-${bank.name}`}
      className="w-44 sm:w-48 shrink-0 px-4 py-3.5 bg-slate-50/80 hover:bg-[#EBF5FB] rounded-xl border border-slate-200/70 hover:border-[#0068A8]/35 hover:-translate-y-1 hover:shadow-md transition-all duration-300 text-center group cursor-pointer flex flex-col justify-center"
    >
      <div className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-[#0068A8] transition-colors whitespace-nowrap">
        {bank.name}
      </div>
      <div className="text-[10px] text-[#009045] font-semibold mt-1">
        From {bank.rate}
      </div>
      <div className="text-[9px] text-slate-400 mt-0.5">
        {bank.tag}
      </div>
    </div>
  );

  return (
    <section className="pt-5 pb-4 bg-white border-b border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            COMPARE & CHOOSE FROM 50+ PREMIER LENDING PARTNERS
          </p>
        </div>

        <div className="relative overflow-hidden py-2">
          {/* Soft Edge Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Seamless Infinite Marquee */}
          <div className="animate-marquee">
            <div className="flex items-stretch gap-4 pr-4 shrink-0">
              {banks.map((bank) => renderBankCard(bank, "primary"))}
            </div>
            <div className="flex items-stretch gap-4 pr-4 shrink-0" aria-hidden="true">
              {banks.map((bank) => renderBankCard(bank, "duplicate"))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
