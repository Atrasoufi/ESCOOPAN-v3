import React, { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Factory,
  MessageCircle,
  Phone,
  Send,
  Truck,
} from 'lucide-react';
import { COMPANY_INFO, ProductCategoryId } from '../data/products';
import { toPersianDigits, validateIranPhone } from '../utils/catalog';
import { BrandLogoMark } from './Navbar';
import { TiltGlowCard } from './TiltGlowCard';
import { Reveal } from './Reveal';

interface ContactFooterSectionProps {
  onNotify: (message: string) => void;
  onSelectCategory: (category: ProductCategoryId) => void;
  onOpenQuote: () => void;
}

export function ContactFooterSection({
  onNotify,
  onSelectCategory,
  onOpenQuote,
}: ContactFooterSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [materialType, setMaterialType] = useState('سنگ نما');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    phone: string;
    city: string;
    materialType: string;
  } | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setFormError('لطفاً نام و نام خانوادگی یا نام شرکت را وارد کنید.');
      return;
    }
    if (!validateIranPhone(phone)) {
      setFormError('شماره تماس معتبر نیست (مثلاً ۰۹۱۸۱۲۳۴۵۶۷ یا ۰۸۶۳۳۰۰۰۰۰۰).');
      return;
    }
    if (city.trim().length < 2) {
      setFormError('لطفاً نام شهر یا استان پروژه را وارد کنید.');
      return;
    }

    setFormError(null);
    setSubmittedRecord({
      name: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      materialType,
    });
    setName('');
    setPhone('');
    setCity('');
    setDetails('');
    onNotify('درخواست استعلام و مشاوره شما با موفقیت ثبت شد.');
  };

  return (
    <>
      {/* Contact & Bulk Inquiry Section */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-bold text-amber-400">ارتباط مستقیم با واحد فروش و کارگاه</p>
            <h2
              id="contact-heading"
              className="mt-1.5 text-2xl font-black text-white sm:text-3xl lg:text-4xl"
            >
              تماس با ما و ثبت سفارش
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              برای دریافت قیمت عمده روز، مشاوره انتخاب اسکوپ مناسب متریال پروژه یا هماهنگی ارسال سراسری، از طریق فرم زیر یا کانال‌های ارتباطی مستقیم با ما در تماس باشید.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Contact Info Column */}
            <Reveal className="lg:col-span-5">
              <TiltGlowCard className="h-full" innerClassName="p-6 sm:p-7" maxTilt={4}>
                <div className="flex h-full flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <h3 className="text-lg font-extrabold text-white">
                      اطلاعات تماس مجموعه تولیدی اسکوپان
                    </h3>

                    <div className="space-y-4 text-sm">
                      <div className="flex items-start gap-3">
                        <Building2 className="mt-1 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                        <div>
                          <div className="text-xs font-semibold text-slate-400">دفتر مرکزی</div>
                          <div className="mt-0.5 font-bold text-slate-100">{COMPANY_INFO.officeAddress}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Factory className="mt-1 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
                        <div>
                          <div className="text-xs font-semibold text-slate-400">کارگاه تولیدی</div>
                          <div className="mt-0.5 font-bold text-slate-100">{COMPANY_INFO.workshopAddress}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                        <div>
                          <div className="text-xs font-semibold text-slate-400">تلفن فروش و مشاوره</div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-3 font-bold text-slate-100 tabular-nums">
                            <a href={COMPANY_INFO.phoneHref} dir="ltr" className="hover:text-amber-300">
                              {COMPANY_INFO.phoneDisplay}
                            </a>
                            <span className="text-slate-600">·</span>
                            <span dir="ltr">{COMPANY_INFO.mobileDisplay}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="mt-1 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                        <div>
                          <div className="text-xs font-semibold text-slate-400">ساعات پاسخگویی</div>
                          <div className="mt-0.5 text-xs font-medium leading-6 text-slate-200 tabular-nums">
                            {COMPANY_INFO.workingHours}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Truck className="mt-1 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                        <div>
                          <div className="text-xs font-semibold text-slate-400">ارسال بار</div>
                          <div className="mt-0.5 text-xs font-medium text-slate-200">
                            {COMPANY_INFO.shippingCoverage}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Direct Messaging Buttons */}
                  <div className="grid grid-cols-1 gap-3 border-t border-slate-800 pt-5 sm:grid-cols-2">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>ارتباط در واتساپ</span>
                    </a>
                    <a
                      href="https://t.me/skopan_industrial"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs font-bold text-cyan-200 transition-colors hover:bg-cyan-500/25"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>کانال و تلگرام فروش</span>
                    </a>
                  </div>
                </div>
              </TiltGlowCard>
            </Reveal>

            {/* Bulk Inquiry Interactive Form */}
            <Reveal delayMs={90} className="lg:col-span-7">
              <TiltGlowCard className="h-full" innerClassName="p-6 sm:p-7" maxTilt={3}>
                <h3 className="text-lg font-extrabold text-white">
                  فرم ثبت سفارش و درخواست مشاوره فنی
                </h3>
                <p className="mt-1.5 text-xs text-slate-400">
                  مشخصات پروژه را وارد کنید تا لیست قیمت عمده و تعداد پیشنهادی اسکوپ برای شما ارسال شود.
                </p>

                {submittedRecord && (
                  <div
                    role="status"
                    data-testid="contact-confirmation"
                    className="mt-5 rounded-xl border border-emerald-400/40 bg-emerald-500/12 p-4 text-xs leading-6 text-emerald-100"
                  >
                    <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>درخواست شما ثبت شد ({submittedRecord.name})</span>
                    </div>
                    <p className="mt-1">
                      واحد فروش اسکوپان برای پروژه {submittedRecord.materialType} در شهر{' '}
                      <strong>{submittedRecord.city}</strong> با شماره{' '}
                      <strong className="tabular-nums">{toPersianDigits(submittedRecord.phone)}</strong> تماس می‌گیرد.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        نام و نام خانوادگی / شرکت *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثلاً مهندس محمدی"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        شماره تماس *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09181234567"
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-950/85 px-4 py-3 text-left text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30 tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-city" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        شهر و استان پروژه *
                      </label>
                      <input
                        id="contact-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="مثلاً اراک، تهران، کرج..."
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-material" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        متریال اصلی نما
                      </label>
                      <select
                        id="contact-material"
                        value={materialType}
                        onChange={(e) => setMaterialType(e.target.value)}
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-950/85 px-4 py-3 text-sm text-white outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                      >
                        <option value="سنگ نما">سنگ نما (تراورتن / گرانیت / مرمریت)</option>
                        <option value="آجر نما">آجر نما و نسوز</option>
                        <option value="سرامیک پرسلان و اسلب">سرامیک پرسلان و اسلب</option>
                        <option value="ترکیبی و ملزومات نصب">ترکیبی + بکسل و چسب یک‌دو‌سه</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      متراژ تقریبی یا شرح سفارش (اختیاری)
                    </label>
                    <textarea
                      id="contact-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="نوع اسکوپ، متراژ نما یا اقلام مورد نیاز مثل بکسل اسکوپ و چسب یک‌دو‌سه را بنویسید..."
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-950/85 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/30"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-200">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 via-amber-400 to-orange-500 px-6 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_28px_rgba(245,158,11,0.35)] transition-all hover:shadow-[0_0_40px_rgba(245,158,11,0.55)] cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>ثبت درخواست استعلام و مشاوره فنی</span>
                  </button>
                </form>
              </TiltGlowCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dark Industrial 4-Column Footer */}
      <footer className="relative mt-8 bg-[#040710]/95">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-l from-transparent via-amber-500/50 to-cyan-400/50"
        />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <BrandLogoMark />
                <div>
                  <div className="text-lg font-black text-white">{COMPANY_INFO.brandName}</div>
                  <div className="text-xs text-slate-400">{COMPANY_INFO.brandSubtitle}</div>
                </div>
              </div>
              <p className="text-xs leading-6 text-slate-400">
                تولید مستقیم اسکوپ سنگ، آجر و سرامیک در کارگاه شهرک خودرو اراک همراه با تأمین سبد کامل ملزومات اجرای نما و ارسال به سراسر کشور.
              </p>
            </div>

            {/* Column 2: Product Categories */}
            <div>
              <h4 className="text-sm font-extrabold text-white">دسته‌بندی محصولات</h4>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('skopan')}
                    className="transition-colors hover:text-amber-300 cursor-pointer"
                  >
                    اسکوپ تولیدی اسکوپان
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('partner')}
                    className="transition-colors hover:text-amber-300 cursor-pointer"
                  >
                    محصولات برندهای همکار
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectCategory('accessories')}
                    className="transition-colors hover:text-amber-300 cursor-pointer"
                  >
                    بکسل اسکوپ، چسب یک‌دو‌سه و ملزومات
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div>
              <h4 className="text-sm font-extrabold text-white">دسترسی سریع</h4>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
                <li>
                  <a href="#hero" className="transition-colors hover:text-cyan-300">
                    صفحه اصلی
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-cyan-300">
                    درباره اسکوپان
                  </a>
                </li>
                <li>
                  <a href="#guide" className="transition-colors hover:text-cyan-300">
                    راهنمای انتخاب و سوالات متداول
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenQuote}
                    className="transition-colors hover:text-amber-300 cursor-pointer"
                  >
                    لیست استعلام قیمت / پیش‌فاکتور
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Addresses & Direct Call */}
            <div>
              <h4 className="text-sm font-extrabold text-white">نشانی و ارتباط</h4>
              <ul className="mt-4 space-y-2.5 text-xs leading-6 text-slate-400">
                <li>دفتر مرکزی: {COMPANY_INFO.officeAddress}</li>
                <li>کارگاه تولیدی: {COMPANY_INFO.workshopAddress}</li>
                <li className="tabular-nums">
                  تلفن فروش:{' '}
                  <a href={COMPANY_INFO.phoneHref} dir="ltr" className="text-amber-300 hover:underline">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© ۱۴۰۵ تمامی حقوق برای مجموعه تولیدی اسکوپان محفوظ است.</p>
            <p className="text-slate-500">تولید تخصصی تجهیزات مهار نمای ساختمان • اراک</p>
          </div>
        </div>
      </footer>
    </>
  );
}
