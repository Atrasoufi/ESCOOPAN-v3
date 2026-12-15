import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Factory,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, Lang, UI_TEXT, t } from '../i18n/translations';
import { buildWhatsappUrl, validatePhoneNumber } from '../utils/catalog';
import { Reveal } from './Reveal';
import { TiltGlowCard } from './TiltGlowCard';

interface ContactFooterSectionProps {
  lang: Lang;
  onNotify: (message: string) => void;
}

export function ContactFooterSection({ lang, onNotify }: ContactFooterSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityProject, setCityProject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = buildWhatsappUrl(
    lang === 'en'
      ? 'Hello ESCOOPAN sales team, I would like to inquire about your facade clamps.'
      : lang === 'ar'
      ? 'مرحباً فريق مبيعات اسكوبان، أرغب في الاستفسار عن مشابك الواجهات.'
      : 'سلام، برای مشاوره و سفارش مستقیم محصولات اسکوپان تماس می‌گیرم.'
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(t(UI_TEXT.contact.errorRequired, lang));
      return;
    }

    if (!validatePhoneNumber(phone)) {
      setError(t(UI_TEXT.contact.errorPhone, lang));
      return;
    }

    setSubmitted(true);
    setName('');
    setPhone('');
    setCityProject('');
    setMessage('');
    onNotify(t(UI_TEXT.contact.toastSuccess, lang));
  };

  const quickLinks = [
    { href: '#hero', label: t(UI_TEXT.nav.home, lang) },
    { href: '#catalog', label: t(UI_TEXT.nav.products, lang) },
    { href: '#endorsements', label: t(UI_TEXT.nav.endorsements, lang) },
    { href: '#about', label: t(UI_TEXT.nav.about, lang) },
    { href: '#contact', label: t(UI_TEXT.nav.contact, lang) },
  ];

  return (
    <>
      <section id="contact" className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-cyan-400">
                <Phone className="h-4 w-4" />
                {t(UI_TEXT.contact.eyebrow, lang)}
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {t(UI_TEXT.contact.title, lang)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {t(UI_TEXT.contact.subtitle, lang)}
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Direct Contact Info Glass Card */}
            <div className="lg:col-span-5">
              <Reveal className="h-full">
                <TiltGlowCard className="h-full" innerClassName="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      {t(UI_TEXT.contact.infoCardTitle, lang)}
                    </h3>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                        <div>
                          <p className="text-xs font-bold text-amber-300">
                            {t(UI_TEXT.about.headOfficeTitle, lang)}
                          </p>
                          <p className="mt-1 text-sm text-slate-200">
                            {t(UI_TEXT.about.headOfficeAddress, lang)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                        <Factory className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                        <div>
                          <p className="text-xs font-bold text-cyan-300">
                            {t(UI_TEXT.about.workshopTitle, lang)}
                          </p>
                          <p className="mt-1 text-sm text-slate-200">
                            {t(UI_TEXT.about.workshopAddress, lang)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                        <div>
                          <p className="text-xs font-bold text-slate-400">
                            {t(UI_TEXT.contact.workingHoursLabel, lang)}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-200">
                            {t(UI_TEXT.contact.workingHoursValue, lang)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Direct Phone, WhatsApp & Telegram Buttons */}
                  <div className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                    <a
                      href={`tel:${CONTACT_CONFIG.phoneHref}`}
                      className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-3 text-sm font-bold text-white transition hover:border-amber-400 hover:text-amber-200"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4 text-amber-400" />
                        <span>{t(UI_TEXT.contact.phoneLabel, lang)}</span>
                      </span>
                      <span dir="ltr" className="font-mono text-xs sm:text-sm">
                        {t(CONTACT_CONFIG.phoneDisplay, lang)}
                      </span>
                    </a>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-3 text-xs font-extrabold text-slate-950 transition hover:brightness-110 sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>{t(UI_TEXT.whatsappLabel, lang)}</span>
                      </a>

                      <a
                        href={`https://t.me/${CONTACT_CONFIG.telegramHandle}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/12 px-3 py-3 text-xs font-bold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white sm:text-sm"
                      >
                        <Send className="h-4 w-4 shrink-0" />
                        <span>{t(UI_TEXT.contact.telegramLabel, lang)}</span>
                      </a>
                    </div>
                  </div>
                </TiltGlowCard>
              </Reveal>
            </div>

            {/* Validated Contact Form Card */}
            <div className="lg:col-span-7">
              <Reveal delayMs={80} className="h-full">
                <TiltGlowCard className="h-full" innerClassName="p-6 sm:p-8" maxTilt={4}>
                  <h3 className="text-lg font-extrabold text-white">
                    {t(UI_TEXT.contact.formTitle, lang)}
                  </h3>

                  {submitted && (
                    <div
                      role="status"
                      className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/12 p-4 text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <div>
                        <p className="text-sm font-extrabold">
                          {t(UI_TEXT.contact.successTitle, lang)}
                        </p>
                        <p className="mt-1 text-xs text-emerald-100/90">
                          {t(UI_TEXT.contact.successBody, lang)}
                        </p>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div
                      role="alert"
                      className="mt-4 rounded-2xl border border-rose-500/40 bg-rose-500/12 px-4 py-3 text-xs font-semibold text-rose-200 sm:text-sm"
                    >
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-bold text-slate-300"
                        >
                          {t(UI_TEXT.contact.fieldName, lang)} *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (submitted) setSubmitted(false);
                          }}
                          placeholder={t(UI_TEXT.contact.fieldNamePlaceholder, lang)}
                          className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-bold text-slate-300"
                        >
                          {t(UI_TEXT.contact.fieldPhone, lang)} *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          dir="ltr"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (submitted) setSubmitted(false);
                          }}
                          placeholder={t(UI_TEXT.contact.fieldPhonePlaceholder, lang)}
                          className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-start text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-city"
                        className="mb-1.5 block text-xs font-bold text-slate-300"
                      >
                        {t(UI_TEXT.contact.fieldCity, lang)}
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        value={cityProject}
                        onChange={(e) => {
                          setCityProject(e.target.value);
                          if (submitted) setSubmitted(false);
                        }}
                        placeholder={t(UI_TEXT.contact.fieldCityPlaceholder, lang)}
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-bold text-slate-300"
                      >
                        {t(UI_TEXT.contact.fieldMessage, lang)} *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (submitted) setSubmitted(false);
                        }}
                        placeholder={t(UI_TEXT.contact.fieldMessagePlaceholder, lang)}
                        className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_12px_30px_rgba(245,158,11,0.3)] transition hover:brightness-110 sm:w-auto"
                    >
                      <Send className="h-4 w-4 shrink-0" />
                      <span>{t(UI_TEXT.contact.submitBtn, lang)}</span>
                    </button>
                  </form>
                </TiltGlowCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Dark Industrial Footer */}
      <footer className="relative border-t border-slate-800/90 bg-[#040710]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
        />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-500 via-orange-600 to-slate-900">
                  <svg viewBox="0 0 36 36" className="h-6 w-6 text-slate-950" aria-hidden="true">
                    <path
                      d="M6 15 L15 9 L18 14 L10 21 Z M30 15 L21 9 L18 14 L26 21 Z M15 11 L21 11 L23 26 L13 26 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-lg font-black text-white">
                    {t(UI_TEXT.brandName, lang)}
                  </span>
                  <span className="ms-2 font-mono text-xs font-bold tracking-wider text-cyan-400">
                    ESCOOPAN
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
                {t(UI_TEXT.footer.description, lang)}
              </p>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-extrabold text-white">
                {t(UI_TEXT.footer.quickLinksTitle, lang)}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition hover:text-amber-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Factory & Office Column */}
            <div className="md:col-span-4">
              <h4 className="text-sm font-extrabold text-white">
                {t(UI_TEXT.footer.locationsTitle, lang)}
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    <strong className="text-slate-200">
                      {t(UI_TEXT.about.headOfficeTitle, lang)}:{' '}
                    </strong>
                    {t(UI_TEXT.about.headOfficeAddress, lang)}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Factory className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>
                    <strong className="text-slate-200">
                      {t(UI_TEXT.about.workshopTitle, lang)}:{' '}
                    </strong>
                    {t(UI_TEXT.about.workshopAddress, lang)}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                  <a
                    href={`tel:${CONTACT_CONFIG.phoneHref}`}
                    dir="ltr"
                    className="font-mono text-slate-200 transition hover:text-amber-300"
                  >
                    {t(CONTACT_CONFIG.phoneDisplay, lang)}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800/80 pt-6 text-center text-xs font-medium text-slate-500">
            {t(UI_TEXT.footer.copyright, lang)}
          </div>
        </div>
      </footer>
    </>
  );
}
