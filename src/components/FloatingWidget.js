"use client";

import React, { useEffect, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function FloatingWidget({ onOpenApply }) {
  const [hideNearFooter, setHideNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const updateVisibility = () => {
      const rect = footer.getBoundingClientRect();
      setHideNearFooter(rect.top <= window.innerHeight - 24);
    };

    updateVisibility();

    const observer = new IntersectionObserver(
      (entries) => {
        const isIntersecting = entries.some((entry) => entry.isIntersecting);
        if (isIntersecting) {
          setHideNearFooter(true);
        } else {
          updateVisibility();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(footer);
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden={hideNearFooter}
      className={`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5 transition-all duration-200 ${
        hideNearFooter
          ? "pointer-events-none translate-y-3 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Live advisor notification badge */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 text-slate-700 text-[11px] font-semibold shadow-md border border-slate-200/90 backdrop-blur-md animate-in slide-in-from-bottom-2 duration-300">
        <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" />
        <span>Loan Advisor Online</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Call button */}
        <a
          href="tel:+919934150500"
          tabIndex={hideNearFooter ? -1 : undefined}
          className="w-11 h-11 rounded-full bg-white hover:bg-slate-50 text-[#0068A8] border border-slate-200 shadow-md flex items-center justify-center transition-all transform hover:scale-105 active:scale-95"
          title="Call Loan Advisor"
        >
          <PhoneIcon className="w-4 h-4 text-[#0068A8]" />
        </a>

        {/* WhatsApp / Apply quick trigger */}
        <button
          type="button"
          tabIndex={hideNearFooter ? -1 : undefined}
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
