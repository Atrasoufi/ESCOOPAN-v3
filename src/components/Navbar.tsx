import React, { useState } from 'react';
import { Globe, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT_CONFIG, Lang, LANG_META, UI_TEXT, t } from '../i18n/translations';
import { buildWhatsappUrl } from '../utils/catalog';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

const LANG_OPTIONS: Lang[] = ['fa', 'en', 'ar'];

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: t(UI_TEXT.nav.home, lang) },
    { href: '#catalog', label: t(UI_TEXT.nav.products, lang) },
    { href: '#endorsements', label: t(UI_TEXT.nav.endorsements, lang) },
    { href: '#about', label: t(UI_TEXT.nav.about, lang) },
    { href: '#contact', label: t(UI_TEXT.nav.contact, lang) },
  ];

  const whatsappUrl = buildWhatsappUrl(
    lang === 'en'
      ? 'Hello ESCOOPAN team, I would like technical advice on galvanized facade clamps.'
      : lang === 'ar'
      ? 'مرحباً فريق اسكوبان، أرغب في استشارة فنية حول مشابك الواجهات المجلفنة.'
      : 'سلام، برای مشاوره فنی خرید اسکوپ گالوانیزه اسکوپان تماس می‌گیرم.'
  );

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Top Glowing Utility Bar */}
      <div className="border-b border-amber-500/20 bg-gradient-to-r from-[#070D1C] via-[#0F172A] to-[#070D1C]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8 sm:text-xs">
          <div className="flex min-w-0 items-center gap-2 text-slate-300">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
            <p className="truncate font-medium">
              {t(UI_TEXT.topBarAnnouncement, lang)}
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <a
              href={`tel:${CONTACT_CONFIG.phoneHref}`}
              dir="ltr"
              aria-label={`${t(UI_TEXT.contact.phoneLabel, lang)}: ${t(CONTACT_CONFIG.phoneDisplay, lang)}`}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-200 transition hover:text-amber-300"
            >
              <Phone className="h-3.5 w-3.5 text-amber-400" />
              <span>{t(CONTACT_CONFIG.phoneDisplay, lang)}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-bold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{t(UI_TEXT.whatsappLabel, lang)}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Floating Glassmorphic Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="relative border-b border-slate-800/80 bg-[#050811]/82 backdrop-blur-xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"
        />

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 lg:px-8">
          {/* Brand Emblem */}
          <a
            href="#hero"
            className="flex min-w-0 shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
          >
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/45 bg-gradient-to-br from-amber-500 via-orange-600 to-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <svg viewBox="0 0 36 36" className="h-6 w-6 text-slate-950" aria-hidden="true">
                <path
                  d="M6 15 L15 9 L18 14 L10 21 Z M30 15 L21 9 L18 14 L26 21 Z M15 11 L21 11 L23 26 L13 26 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-base font-black tracking-tight text-white sm:text-lg">
                  {t(UI_TEXT.brandName, lang)}
                </span>
                {lang !== 'en' && (
                  <span className="hidden rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-cyan-300 sm:inline-block">
                    ESCOOPAN
                  </span>
                )}
              </div>
              <p className="hidden truncate text-[11px] font-medium text-slate-400 sm:block">
                {t(UI_TEXT.brandTagline, lang)}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-800/70 hover:text-amber-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right/End Controls: Glowing Trilingual Switcher + Direct Call/WhatsApp + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            {/* Trilingual Language Switcher */}
            <div
              role="group"
              aria-label={t(UI_TEXT.nav.langSwitcherAria, lang)}
              className="flex items-center rounded-xl border border-slate-700/80 bg-slate-900/90 p-0.5 shadow-[0_0_20px_rgba(6,182,212,0.12)]"
            >
              <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-cyan-400 sm:block" aria-hidden="true" />
              {LANG_OPTIONS.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={active}
                    className={`rounded-lg px-2 py-1 text-[11px] font-extrabold tracking-wide transition-all sm:px-2.5 sm:text-xs ${
                      active
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-[0_0_14px_rgba(245,158,11,0.45)]'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {LANG_META[code].shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Direct Call / WhatsApp Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(UI_TEXT.whatsappLabel, lang)}
              className="btn-shimmer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-amber-500/45 bg-gradient-to-r from-amber-500/20 to-cyan-500/15 px-2.5 text-xs font-extrabold text-amber-200 transition hover:border-amber-400 hover:from-amber-500 hover:to-orange-600 hover:text-slate-950 sm:h-10 sm:px-3.5"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="hidden xl:inline">{t(UI_TEXT.directCallLabel, lang)}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-controls="mobile-navigation"
              aria-label={t(UI_TEXT.nav.menuAria, lang)}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-200 transition hover:border-amber-400 hover:text-white lg:hidden sm:h-10 sm:w-10"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <div
          id="mobile-navigation"
          inert={!mobileMenuOpen}
          aria-hidden={!mobileMenuOpen}
          className={`grid overflow-hidden transition-all duration-300 lg:hidden ${
            mobileMenuOpen ? 'grid-rows-[1fr] border-t border-slate-800/80' : 'grid-rows-[0fr]'
          }`}
        >
          <div className="min-h-0 bg-[#070D1C]/95 px-4">
            <div className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-slate-800/80 hover:text-amber-300"
                >
                  {link.label}
                </a>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-3">
                <a
                  href={`tel:${CONTACT_CONFIG.phoneHref}`}
                  dir="ltr"
                  aria-label={`${t(UI_TEXT.contact.phoneLabel, lang)}: ${t(CONTACT_CONFIG.phoneDisplay, lang)}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5 text-xs font-bold text-slate-200"
                >
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span dir="ltr">{t(CONTACT_CONFIG.phoneDisplay, lang)}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-2.5 text-xs font-extrabold text-slate-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t(UI_TEXT.whatsappLabel, lang)}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
