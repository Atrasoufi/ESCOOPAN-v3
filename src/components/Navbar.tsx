import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  ClipboardList,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { COMPANY_INFO, ProductCategoryId } from '../data/products';
import { toPersianDigits } from '../utils/catalog';

interface NavbarProps {
  quoteCount: number;
  onOpenQuote: () => void;
  onOpenSearch: () => void;
  onSelectCategory: (category: ProductCategoryId) => void;
}

export function BrandLogoMark() {
  return (
    <svg
      viewBox="0 0 44 44"
      className="h-10 w-10 shrink-0 drop-shadow-[0_0_12px_rgba(245,158,11,0.35)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skopanMetalGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id="skopanSteel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="skopanFrame" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#090F1E" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="11"
        fill="url(#skopanFrame)"
        stroke="rgba(148,163,184,0.3)"
        strokeWidth="1.2"
      />
      <path d="M11 14 L25 14 L30 22 L19 22 Z" fill="url(#skopanSteel)" />
      <path d="M14 22 L33 22 L28 31 L14 31 Z" fill="url(#skopanMetalGold)" />
      <path d="M21 10 L25 14 L19 22 L14 22 Z" fill="#F8FAFC" opacity="0.7" />
      <circle cx="22" cy="26.5" r="2.2" fill="#050811" />
    </svg>
  );
}

const PRODUCT_DROPDOWN_LINKS: { label: string; category: ProductCategoryId }[] = [
  { label: 'اسکوپ تولیدی اسکوپان (سنگ، آجر، سرامیک)', category: 'skopan' },
  { label: 'محصولات برندهای همکار', category: 'partner' },
  { label: 'متفرقات و ملزومات اجرا', category: 'accessories' },
];

export function Navbar({
  quoteCount,
  onOpenQuote,
  onOpenSearch,
  onSelectCategory,
}: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (category: ProductCategoryId) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onSelectCategory(category);
  };

  return (
    <>
      {/* Top Glowing Utility Bar */}
      <div className="relative z-40 border-b border-amber-500/20 bg-gradient-to-l from-[#090F1E] via-[#0F172A] to-[#090F1E] text-xs text-slate-300">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-amber-400/60 to-cyan-400/60"
        />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium text-slate-200 sm:text-xs">
            {COMPANY_INFO.topBarAnnouncement}
          </p>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-amber-300 whitespace-nowrap tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              <span dir="ltr">{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <span className="h-3.5 w-px bg-slate-700" aria-hidden="true" />
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-500/20 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>واتساپ مستقیم</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Glassmorphic Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#050811]/88 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
            : 'bg-[#050811]/70 backdrop-blur-lg'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-l from-transparent via-amber-500/45 to-cyan-400/45"
        />
        <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between gap-2 px-3 sm:h-[68px] sm:gap-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
          >
            <BrandLogoMark />
            <div className="flex flex-col leading-tight">
              <span className="text-base font-extrabold tracking-tight text-white sm:text-lg whitespace-nowrap">
                {COMPANY_INFO.brandName}
              </span>
              <span className="hidden text-[11px] font-medium text-slate-400 sm:block whitespace-nowrap">
                {COMPANY_INFO.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="منوی اصلی"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            <a
              href="#hero"
              className="py-2 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              صفحه اصلی
            </a>

            {/* Products Animated Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 py-2 text-slate-200 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>محصولات</span>
                <ChevronDown
                  className={`h-4 w-4 text-amber-400 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                role="menu"
                className={`absolute right-0 top-full mt-1.5 w-80 origin-top-right rounded-2xl border border-slate-700/80 bg-[#0B1120]/96 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  dropdownOpen
                    ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                    : 'pointer-events-none translate-y-2 scale-95 opacity-0'
                }`}
              >
                {PRODUCT_DROPDOWN_LINKS.map((item) => (
                  <button
                    key={item.category}
                    type="button"
                    role="menuitem"
                    onClick={() => handleCategoryClick(item.category)}
                    className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-right text-sm font-medium text-slate-200 transition-colors hover:bg-amber-500/12 hover:text-amber-200 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-amber-400/80">←</span>
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#about"
              className="py-2 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              درباره اسکوپان
            </a>
            <a
              href="#guide"
              className="py-2 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              راهنمای انتخاب و اجرا
            </a>
            <a
              href="#contact"
              className="py-2 transition-colors hover:text-amber-300 whitespace-nowrap shrink-0"
            >
              تماس با ما و ثبت سفارش
            </a>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="جستجو در محصولات"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 transition-all hover:border-cyan-400/60 hover:bg-slate-800/90 hover:text-cyan-200 cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-shimmer relative inline-flex h-10 items-center gap-2 rounded-xl border border-amber-400/45 bg-gradient-to-l from-amber-500 to-orange-600 px-3.5 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.32)] transition-all hover:shadow-[0_0_32px_rgba(245,158,11,0.55)] active:scale-[0.97] sm:px-4 sm:text-sm whitespace-nowrap cursor-pointer"
            >
              <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">لیست استعلام قیمت</span>
              <span className="sm:hidden">استعلام</span>
              <span
                key={quoteCount}
                data-testid="quote-count-badge"
                className="inline-flex min-w-6 items-center justify-center rounded-md bg-slate-950/90 px-1.5 py-0.5 text-xs font-extrabold text-amber-300 tabular-nums transition-transform duration-200"
              >
                {toPersianDigits(quoteCount)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-200 transition-colors hover:border-amber-400/60 lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
            mobileMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden border-t border-slate-800/80 bg-[#070C1A]/98 backdrop-blur-xl">
            <nav aria-label="منوی موبایل" className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                صفحه اصلی
              </a>
              <div className="my-1 rounded-xl border border-slate-800/90 bg-slate-900/50 p-2">
                <div className="px-2 py-1 text-xs font-semibold text-amber-400">دسته‌بندی محصولات</div>
                {PRODUCT_DROPDOWN_LINKS.map((item) => (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => handleCategoryClick(item.category)}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-right text-sm text-slate-200 hover:bg-amber-500/10 hover:text-amber-200"
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                درباره اسکوپان
              </a>
              <a
                href="#guide"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                راهنمای انتخاب و اجرا
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80"
              >
                تماس با ما و ثبت سفارش
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

