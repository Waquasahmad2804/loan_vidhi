"use client";

import React, { useState, useEffect, useLayoutEffect, useRef, useId, useCallback, useSyncExternalStore } from "react";
import {
  PhoneIcon,
  MailIcon,
  MenuIcon,
  CloseIcon,
  ShieldCheckIcon,
  SparklesIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  UserIcon,
  BuildingIcon,
  HomeModernIcon,
  AcademicCapIcon,
  TruckIcon,
  BanknotesIcon,
  CheckCircleIcon,
  CalculatorIcon,
  FileTextIcon,
  TrendingUpIcon,
  UsersIcon,
  LightBulbIcon,
  ClockIcon,
} from "./Icons";
import { INSURANCE_PRODUCTS } from "@/data/insuranceProducts";

const LOAN_MENU_ITEMS = [
  {
    name: "Personal Loan",
    meta: "From 10.25% p.a.",
    href: "#services",
    icon: UserIcon,
    badgeClass: "bg-[#EBF5FB] text-[#0068A8]",
  },
  {
    name: "Business Loan",
    meta: "Up to ₹5 Crores",
    href: "#services",
    icon: BuildingIcon,
    badgeClass: "bg-[#EBF8F0] text-[#009045]",
  },
  {
    name: "Home Loan",
    meta: "From 8.40% p.a.",
    href: "#services",
    icon: HomeModernIcon,
    badgeClass: "bg-[#EBF5FB] text-[#0080C0]",
  },
  {
    name: "Mortgage Loan",
    meta: "Loan Against Property",
    href: "#services",
    icon: BanknotesIcon,
    badgeClass: "bg-[#FFF9E6] text-[#B37D00]",
  },
  {
    name: "Education Loan",
    meta: "India & Abroad",
    href: "#services",
    icon: AcademicCapIcon,
    badgeClass: "bg-[#FDF0F3] text-[#DE1E4F]",
  },
  {
    name: "Vehicle Loan",
    meta: "Car & Commercial",
    href: "#services",
    icon: TruckIcon,
    badgeClass: "bg-[#EBF8F0] text-[#009045]",
  },
];

const RESOURCE_MENU_ITEMS = [
  { name: "About Loan Vidhi", desc: "Our mission & 50+ banking partners", href: "#about", icon: ShieldCheckIcon },
  { name: "Why Choose Us", desc: "Zero hidden charges & fast sanction", href: "#why-us", icon: SparklesIcon },
  { name: "3-Step Process", desc: "From application to 24h disbursal", href: "#how-it-works", icon: ClockIcon },
  { name: "Document Checklist", desc: "Salaried & self-employed KYC guide", href: "#documents", icon: FileTextIcon },
  { name: "Customer Reviews", desc: "Verified borrower stories", href: "#testimonials", icon: UsersIcon },
  { name: "FAQs", desc: "Rates, eligibility & tenure answers", href: "#faq", icon: LightBulbIcon },
];

const INSURANCE_ICONS = {
  shield: ShieldCheckIcon,
  check: CheckCircleIcon,
  truck: TruckIcon,
  sparkles: SparklesIcon,
  home: HomeModernIcon,
};

const INSURANCE_BADGE_STYLES = [
  "bg-[#FDF0F3] text-[#DE1E4F]",
  "bg-[#EBF8F0] text-[#009045]",
  "bg-[#EBF5FB] text-[#0068A8]",
  "bg-[#FFF9E6] text-[#B37D00]",
  "bg-[#EBF5FB] text-[#0080C0]",
];

const SCROLLSPY_SECTIONS = [
  { sectionId: "hero", href: "#hero" },
  { sectionId: "services", href: "#services" },
  { sectionId: "insurance", href: "#insurance" },
  { sectionId: "emi-calculator", href: "#emi-calculator" },
  { sectionId: "comparison", href: "#comparison" },
];

const NAV_DESKTOP_MIN_PX = 1024;

function subscribeNavLayout(onChange) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(`(min-width: ${NAV_DESKTOP_MIN_PX}px)`);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getNavLayoutSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(min-width: ${NAV_DESKTOP_MIN_PX}px)`).matches;
}

function getNavLayoutServerSnapshot() {
  return false;
}

export default function Navbar({ onOpenApply, onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const isWide = useSyncExternalStore(subscribeNavLayout, getNavLayoutSnapshot, getNavLayoutServerSnapshot);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);

  const uid = useId().replace(/:/g, "");
  const siteMenuId = `lv-site-menu-${uid}`;
  const loansMenuId = `lv-loans-menu-${uid}`;
  const insuranceMenuId = `lv-insurance-menu-${uid}`;
  const resourcesMenuId = `lv-resources-menu-${uid}`;

  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const siteMenuRef = useRef(null);
  const menuBtnRef = useRef(null);
  const navListRef = useRef(null);

  const loansItemRef = useRef(null);
  const loansTriggerRef = useRef(null);
  const loansMenuRef = useRef(null);

  const insuranceItemRef = useRef(null);
  const insuranceTriggerRef = useRef(null);
  const insuranceMenuRef = useRef(null);

  const resourcesItemRef = useRef(null);
  const resourcesTriggerRef = useRef(null);
  const resourcesMenuRef = useRef(null);

  const isWideRef = useRef(isWide);
  isWideRef.current = isWide;
  const supportsPopover = useCallback(() => {
    return typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover");
  }, []);

  const getSubmenus = useCallback(() => {
    return [
      { key: "loans", item: loansItemRef.current, trigger: loansTriggerRef.current, menu: loansMenuRef.current },
      { key: "insurance", item: insuranceItemRef.current, trigger: insuranceTriggerRef.current, menu: insuranceMenuRef.current },
      { key: "resources", item: resourcesItemRef.current, trigger: resourcesTriggerRef.current, menu: resourcesMenuRef.current },
    ].filter((entry) => entry.item && entry.trigger && entry.menu);
  }, []);

  const isPopoverVisible = useCallback((el) => {
    if (!el) return false;
    try {
      return el.matches(":popover-open") || el.classList.contains("lv-popover-open");
    } catch {
      return el.classList.contains("lv-popover-open");
    }
  }, []);

  const openPopover = useCallback(
    (el, source) => {
      if (!el) return;
      if (supportsPopover() && el.hasAttribute("popover")) {
        try {
          if (source) el.showPopover({ source });
          else el.showPopover();
        } catch {
          try {
            el.showPopover();
          } catch {
            /* ignore if already open or detached */
          }
        }
      } else {
        el.classList.add("lv-popover-open");
      }
    },
    [supportsPopover]
  );

  const closePopover = useCallback(
    (el) => {
      if (!el) return;
      if (supportsPopover() && el.hasAttribute("popover")) {
        try {
          if (el.matches(":popover-open")) el.hidePopover();
        } catch {
          /* ignore */
        }
      } else {
        el.classList.remove("lv-popover-open");
      }
    },
    [supportsPopover]
  );

  // Scroll shadow tracking
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    if (!isWide) return;
    setSiteMenuOpen(false);
    setOpenMobileGroup(null);
    const siteMenu = siteMenuRef.current;
    if (siteMenu) closePopover(siteMenu);
  }, [isWide, closePopover]);

  // Native toggle listeners for siteMenu & submenus
  useEffect(() => {
    const siteMenu = siteMenuRef.current;
    if (!siteMenu) return;

    const handleSiteToggle = (e) => {
      setSiteMenuOpen(e.newState === "open");
    };

    siteMenu.addEventListener("toggle", handleSiteToggle);

    // Lightweight fallback only when native Popover API is unavailable
    let fallbackCleanup = () => {};
    if (!supportsPopover()) {
      const onDocClick = (e) => {
        if (isPopoverVisible(siteMenu) && !siteMenu.contains(e.target) && !menuBtnRef.current?.contains(e.target)) {
          siteMenu.classList.remove("lv-popover-open");
          setSiteMenuOpen(false);
        }
      };
      const onKeyDown = (e) => {
        if (e.key !== "Escape") return;
        if (isPopoverVisible(siteMenu)) {
          siteMenu.classList.remove("lv-popover-open");
          setSiteMenuOpen(false);
          menuBtnRef.current?.focus();
        }
      };
      document.addEventListener("click", onDocClick);
      document.addEventListener("keydown", onKeyDown);
      fallbackCleanup = () => {
        document.removeEventListener("click", onDocClick);
        document.removeEventListener("keydown", onKeyDown);
      };
    }

    return () => {
      siteMenu.removeEventListener("toggle", handleSiteToggle);
      fallbackCleanup();
    };
  }, [isPopoverVisible, supportsPopover]);

  // Scrollspy (scroll-target-group + IntersectionObserver fallback)
  useEffect(() => {
    const navList = navListRef.current;
    if (!navList) return;

    const topLinks = Array.from(navList.querySelectorAll("a.lv-nav-link"));

    if (typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto")) {
      const syncAriaCurrent = () => {
        let currentLink = null;
        try {
          currentLink = navList.querySelector("a.lv-nav-link:target-current");
        } catch {
          currentLink = null;
        }
        topLinks.forEach((link) => {
          if (link === currentLink) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    // Fallback for browsers without scroll-target-group (Firefox, Safari)
    const setActiveHref = (href) => {
      topLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === href;
        link.classList.toggle("target-current", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const sectionEntries = SCROLLSPY_SECTIONS.map(({ sectionId, href }) => ({
      el: document.getElementById(sectionId),
      href,
    })).filter((item) => item.el);

    if (!sectionEntries.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const match = sectionEntries.find((s) => s.el === visible.target);
        if (match) setActiveHref(match.href);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.2, 0.5] }
    );

    sectionEntries.forEach(({ el }) => observer.observe(el));
    setActiveHref("#hero");

    return () => observer.disconnect();
  }, []);

  const handleMenuButtonClick = () => {
    if (supportsPopover()) return;
    const siteMenu = siteMenuRef.current;
    if (!siteMenu) return;
    const nextOpen = !isPopoverVisible(siteMenu);
    siteMenu.classList.toggle("lv-popover-open", nextOpen);
    setSiteMenuOpen(nextOpen);
  };

  const closeAllMenus = useCallback(() => {
    const siteMenu = siteMenuRef.current;
    if (!isWideRef.current && siteMenu) {
      closePopover(siteMenu);
      setSiteMenuOpen(false);
    }
    setOpenMobileGroup(null);
    getSubmenus().forEach(({ trigger }) => {
      trigger.setAttribute("aria-expanded", "false");
    });
  }, [closePopover, getSubmenus]);

  const handleDropdownTriggerClick = (e, groupKey) => {
    if (isWideRef.current) return;
    e.preventDefault();
    setOpenMobileGroup((prev) => (prev === groupKey ? null : groupKey));
  };

  const topLinkClass =
    "lv-nav-link inline-flex items-center px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap text-slate-700 hover:text-[#0068A8] hover:bg-slate-100/80 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8] w-full";

  const dropdownTriggerClass =
    "inline-flex items-center justify-between gap-1 px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap text-slate-700 hover:text-[#0068A8] hover:bg-slate-100/80 rounded-xl transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8] w-full aria-expanded:bg-[#EBF5FB] aria-expanded:text-[#00558C] group";

  return (
    <>
      {/* Brand Spectrum Accent Hairline */}
      <div
        className="h-[3px] w-full bg-gradient-to-r from-[#0068A8] via-[#009045] via-60% via-[#F7B900] to-[#DE1E4F]"
        aria-hidden="true"
      />

      {/* Non-sticky Top Trust & Contact Strip (scrolls away cleanly) */}
      <div className="bg-gradient-to-r from-[#F3F8FC] via-white to-[#F2FAF6] text-slate-600 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-200/75">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#009045] live-pulse" aria-hidden="true" />
              <span className="text-[#007A3A] font-bold tracking-wide uppercase text-[10px]">
                Instant Approval Desk Online
              </span>
            </div>

            <a
              href="tel:+919934150500"
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-[#0068A8] font-semibold transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5 text-[#0068A8]" />
              <span>+91-99341-50500</span>
            </a>

            <a
              href="mailto:info@loanvidhi.com"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0068A8] font-medium transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5 text-[#0068A8]" />
              <span>info@loanvidhi.com</span>
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-slate-700 font-semibold">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-[#009045]" />
              <span>50+ RBI Registered Partners</span>
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#FDF0F3] text-[#C81744] border border-[#DE1E4F]/20 font-bold text-[10px] tracking-wide">
              0% Advance Fees
            </span>
          </div>
        </div>
      </div>

      {/* Single-Row Sticky Navigation Header */}
      <header
        ref={headerRef}
        suppressHydrationWarning
        className={`lv-header ${isWide ? "is-wide" : ""} sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-[0_10px_30px_-12px_rgba(15,23,42,0.14)] border-b border-slate-200/85"
            : "bg-white/95 backdrop-blur-md border-b border-slate-200/65"
        }`}
      >
        <div
          ref={innerRef}
          className="lv-header-inner max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4"
        >
          {/* Crisp Emblem + Wordmark Brand Lockup */}
          <a
            href="/#hero"
            onClick={closeAllMenus}
            className="inline-flex items-center gap-2.5 group shrink-0 rounded-xl py-1 pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8]"
          >
            <img
              src="/favicon.ico.png"
              alt=""
              width={40}
              height={40}
              className="w-10 h-10 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="text-[20px] tracking-tight flex items-baseline gap-1">
                <span className="font-black text-[#00558C]">LOAN</span>
                <span className="font-extrabold text-[#DE1E4F]">Vidhi</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.11em] text-slate-500 mt-0.5">
                Fast &amp; Transparent
              </span>
            </span>
          </a>

          {/* Primary Navigation Landmark */}
          <nav aria-label="Primary" className="flex items-center gap-2">
            {/* Collapsed-mode right-side quick CTA + Menu trigger */}
            <button
              type="button"
              onClick={() => onOpenApply?.("General Loan")}
              className="lv-mobile-apply hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#00568C] hover:to-[#0068A8] shadow-sm shadow-[#0068A8]/25 transition-all cursor-pointer"
            >
              <span>Apply Online</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              popoverTarget={siteMenuId}
              popoverTargetAction="toggle"
              aria-controls={siteMenuId}
              aria-expanded={siteMenuOpen}
              onClick={handleMenuButtonClick}
              className="lv-menu-btn inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200/90 bg-slate-50/90 hover:bg-slate-100 text-slate-800 text-xs font-bold shadow-2xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8]"
            >
              <span aria-hidden="true" className="inline-flex">
                {siteMenuOpen ? <CloseIcon className="w-4 h-4" /> : <MenuIcon className="w-4 h-4" />}
              </span>
              <span>{siteMenuOpen ? "Close" : "Menu"}</span>
            </button>

            {/* Shared Semantic Navigation Tree */}
            <div
              id={siteMenuId}
              ref={siteMenuRef}
              popover={isWide ? undefined : "auto"}
              className="lv-site-menu bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-3"
            >
              <ul ref={navListRef} className="lv-nav-list flex flex-col gap-0.5">
                <li>
                  <a href="/#hero" onClick={closeAllMenus} className={topLinkClass}>
                    Home
                  </a>
                </li>

                {/* Loans Dropdown */}
                <li ref={loansItemRef} className="relative lv-nav-dropdown">
                  <button
                    ref={loansTriggerRef}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={!isWide ? openMobileGroup === "loans" : false}
                    aria-controls={loansMenuId}
                    onClick={(e) => handleDropdownTriggerClick(e, "loans")}
                    className={dropdownTriggerClass}
                  >
                    <span>Loans</span>
                    <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0068A8] transition-transform duration-200 group-aria-expanded:rotate-180 group-aria-expanded:text-[#0068A8]" />
                  </button>

                  <div
                    id={loansMenuId}
                    ref={loansMenuRef}
                    hidden={!isWide && openMobileGroup !== "loans"}
                    className="lv-dropdown lv-dropdown-loans lv-dropdown-panel ml-3 pl-3 border-l-2 border-[#0068A8]/25 mt-1 mb-1.5"
                  >
                    <div className="lv-wide-only items-center justify-between px-2.5 pb-2 mb-1.5 border-b border-slate-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Loan Products
                      </span>
                      <span className="text-[11px] font-semibold text-[#009045] bg-[#EBF8F0] px-2 py-0.5 rounded-full">
                        50+ Banks
                      </span>
                    </div>

                    <ul className="lv-loans-grid flex flex-col gap-0.5">
                      {LOAN_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.name}>
                            <a
                              href={item.href}
                              onClick={closeAllMenus}
                              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group/item"
                            >
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.badgeClass}`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="flex flex-col min-w-0">
                                <span className="text-[13px] font-bold text-slate-800 group-hover/item:text-[#0068A8] truncate">
                                  {item.name}
                                </span>
                                <span className="text-[11px] font-medium text-slate-500 truncate">{item.meta}</span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between gap-2 px-1">
                      <a
                        href="/#comparison"
                        onClick={closeAllMenus}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0068A8] hover:text-[#004E82] px-2 py-1 rounded-lg hover:bg-[#EBF5FB] transition-colors"
                      >
                        <TrendingUpIcon className="w-3.5 h-3.5" />
                        <span>Compare rates</span>
                      </a>
                      <a
                        href="/#services"
                        onClick={closeAllMenus}
                        className="inline-flex items-center gap-1 text-[12px] font-bold text-slate-600 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <span>All loans</span>
                        <ArrowRightIcon className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </li>

                {/* Insurance Dropdown */}
                <li ref={insuranceItemRef} className="relative lv-nav-dropdown">
                  <button
                    ref={insuranceTriggerRef}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={!isWide ? openMobileGroup === "insurance" : false}
                    aria-controls={insuranceMenuId}
                    onClick={(e) => handleDropdownTriggerClick(e, "insurance")}
                    className={dropdownTriggerClass}
                  >
                    <span>Insurance</span>
                    <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#009045] transition-transform duration-200 group-aria-expanded:rotate-180 group-aria-expanded:text-[#009045]" />
                  </button>

                  <div
                    id={insuranceMenuId}
                    ref={insuranceMenuRef}
                    hidden={!isWide && openMobileGroup !== "insurance"}
                    className="lv-dropdown lv-dropdown-insurance lv-dropdown-panel ml-3 pl-3 border-l-2 border-[#009045]/25 mt-1 mb-1.5"
                  >
                    <div className="lv-wide-only items-center justify-between px-2.5 pb-2 mb-1.5 border-b border-slate-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Protection Plans
                      </span>
                      <span className="text-[11px] font-semibold text-[#009045]">Leading Insurers</span>
                    </div>

                    <ul className="space-y-0.5">
                      {INSURANCE_PRODUCTS.map((item, idx) => {
                        const Icon = INSURANCE_ICONS[item.iconKey] || ShieldCheckIcon;
                        const badgeStyle = INSURANCE_BADGE_STYLES[idx % INSURANCE_BADGE_STYLES.length];
                        return (
                          <li key={item.id}>
                            <a
                              href={`#insurance-${item.id}`}
                              onClick={closeAllMenus}
                              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#EBF8F0]/60 transition-colors group/item"
                            >
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${badgeStyle}`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="flex flex-col min-w-0">
                                <span className="text-[13px] font-bold text-slate-800 group-hover/item:text-[#009045] truncate">
                                  {item.name}
                                </span>
                                <span className="text-[11px] font-medium text-slate-500 truncate">{item.tagline}</span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-2 pt-2 border-t border-slate-100 px-1">
                      <a
                        href="/#insurance"
                        onClick={closeAllMenus}
                        className="flex items-center justify-between text-[12px] font-bold text-[#0068A8] hover:text-[#004E82] px-2 py-1.5 rounded-lg hover:bg-[#EBF5FB] transition-colors"
                      >
                        <span>View all insurance plans</span>
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </li>

                <li>
                  <a href="/#emi-calculator" onClick={closeAllMenus} className={topLinkClass}>
                    <CalculatorIcon className="w-3.5 h-3.5 mr-1.5 text-[#0068A8] shrink-0 hidden xl:inline-block" />
                    <span>EMI Calculator</span>
                  </a>
                </li>

                <li>
                  <a href="/#comparison" onClick={closeAllMenus} className={topLinkClass}>
                    Compare
                  </a>
                </li>

                {/* Resources Dropdown */}
                <li ref={resourcesItemRef} className="relative lv-nav-dropdown">
                  <button
                    ref={resourcesTriggerRef}
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={!isWide ? openMobileGroup === "resources" : false}
                    aria-controls={resourcesMenuId}
                    onClick={(e) => handleDropdownTriggerClick(e, "resources")}
                    className={dropdownTriggerClass}
                  >
                    <span>Resources</span>
                    <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0068A8] transition-transform duration-200 group-aria-expanded:rotate-180 group-aria-expanded:text-[#0068A8]" />
                  </button>

                  <div
                    id={resourcesMenuId}
                    ref={resourcesMenuRef}
                    hidden={!isWide && openMobileGroup !== "resources"}
                    className="lv-dropdown lv-dropdown-resources lv-dropdown-panel ml-3 pl-3 border-l-2 border-slate-200 mt-1 mb-1.5"
                  >
                    <ul className="space-y-0.5">
                      {RESOURCE_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.name}>
                            <a
                              href={item.href}
                              onClick={closeAllMenus}
                              className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors group/item"
                            >
                              <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 group-hover/item:bg-[#EBF5FB] group-hover/item:text-[#0068A8] flex items-center justify-center shrink-0 transition-colors">
                                <Icon className="w-4 h-4" />
                              </span>
                              <span className="flex flex-col min-w-0">
                                <span className="text-[13px] font-bold text-slate-800 group-hover/item:text-[#0068A8] truncate">
                                  {item.name}
                                </span>
                                <span className="text-[11px] font-medium text-slate-500 truncate">{item.desc}</span>
                              </span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={() => {
                      closeAllMenus();
                      onOpenContact?.();
                    }}
                    className={`${topLinkClass} text-left cursor-pointer`}
                  >
                    Contact Us
                  </button>
                </li>
              </ul>

              {/* Collapsed Menu Footer CTAs */}
              <div className="lv-mobile-only mt-3 pt-3 border-t border-slate-100 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] px-1">
                  <a
                    href="tel:+919934150500"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-[#0068A8]"
                  >
                    <PhoneIcon className="w-3.5 h-3.5 text-[#0068A8]" />
                    <span>+91-99341-50500</span>
                  </a>
                  <span className="text-[#DE1E4F] font-bold">0% Advance Fees</span>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <a
                    href="/#eligibility"
                    onClick={closeAllMenus}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0068A8] bg-[#EBF5FB] hover:bg-[#DCEEFB] border border-[#0068A8]/20 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F]" />
                    <span>Check Loan Eligibility</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      closeAllMenus();
                      onOpenApply?.("General Loan");
                    }}
                    className="w-full py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider font-bold text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] shadow-md shadow-[#0068A8]/20 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Apply For Loan</span>
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop Action CTAs */}
          <div className="lv-header-actions shrink-0">
            <a
              href="/#eligibility"
              className="px-3.5 py-2 text-xs font-bold whitespace-nowrap text-[#0068A8] bg-[#EBF5FB] hover:bg-[#DCEEFB] rounded-xl border border-[#0068A8]/20 transition-all hover:-translate-y-0.5 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8]"
            >
              <SparklesIcon className="w-3.5 h-3.5 text-[#DE1E4F] shrink-0" />
              <span>Check Eligibility</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenApply?.("General Loan")}
              className="group px-4 py-2.5 text-xs uppercase tracking-wider font-bold whitespace-nowrap text-white bg-gradient-to-r from-[#0068A8] to-[#0080C0] hover:from-[#00568C] hover:to-[#0068A8] rounded-xl shadow-md shadow-[#0068A8]/25 hover:shadow-lg hover:shadow-[#0068A8]/30 transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0068A8]"
            >
              <span>Apply Online</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
