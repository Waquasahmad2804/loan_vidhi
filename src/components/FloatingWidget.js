"use client";

import React from "react";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function FloatingWidget({ onOpenApply }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Live advisor notification badge */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-slate-700 text-[11px] font-semibold shadow-md border border-slate-200/90 backdrop-blur-md animate-in slide-in-from-bottom-2 duration-300">
        <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
        <span>Loan Advisor Online</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Call button */}
        <a
          href="tel:+919876543210"
          className="w-11 h-11 rounded-full bg-white hover:bg-slate-50 text-[#0068A8] border border-slate-200 shadow-md flex items-center justify-center transition-all transform hover:scale-105 active:scale-95"
          title="Call Loan Advisor"
        >
          <PhoneIcon className="w-4 h-4 text-[#0068A8]" />
        </a>

        {/* WhatsApp / Apply quick trigger */}
        <button
          onClick={() => onOpenApply("Urgent Inquiry")}
          className="h-11 px-4 rounded-full bg-[#009045] hover:bg-[#007A3A] text-white shadow-md flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 cursor-pointer font-bold text-xs uppercase tracking-wider"
        >
          <WhatsAppIcon className="w-4 h-4 text-white" />
          <span className="hidden sm:inline">Instant Assistance</span>
        </button>
      </div>
    </div>
  );
}
