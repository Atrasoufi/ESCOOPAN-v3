import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { COMPANY_INFO, Product } from '../data/products';
import {
  formatWhatsAppQuoteSummary,
  getTotalQuoteUnits,
  QuoteItem,
  toPersianDigits,
  validateIranPhone,
} from '../utils/catalog';

interface QuoteDrawerProps {
  open: boolean;
  items: QuoteItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
  onNotify: (message: string) => void;
}

export function QuoteDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
  onNotify,
}: QuoteDrawerProps) {
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const totalUnits = getTotalQuoteUnits(items);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (items.length === 0) {
      setErrorMsg('ابتدا حداقل یک محصول به لیست استعلام اضافه کنید.');
      return;
    }
    if (!validateIranPhone(phone)) {
      setErrorMsg('لطفاً شماره تماس معتبر وارد کنید (مثلاً ۰۹۱۸۱۲۳۴۵۶۷).');
      return;
    }
    if (city.trim().length < 2) {
      setErrorMsg('لطفاً نام شهر پروژه را وارد کنید.');
      return;
    }

    setErrorMsg(null);
    const summary = formatWhatsAppQuoteSummary(items, products, {
      phone,
      city,
      name: customerName,
    });
    setConfirmedSummary(summary);
    onNotify('درخواست استعلام قیمت شما ثبت و آماده ارسال شد.');
  };

  const handleCopySummary = async () => {
    if (!confirmedSummary) return;
    try {
      await navigator.clipboard.writeText(confirmedSummary);
      setCopied(true);
      onNotify('متن لیست استعلام در حافظه کپی شد.');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('امکان کپی خودکار نبود؛ متن را به صورت دستی انتخاب کنید.');
    }
  };

  const handleResetAfterSubmit = () => {
    setConfirmedSummary(null);
    setPhone('');
    setCity('');
    setCustomerName('');
    onClearAll();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity duration-200"
      />

      {/* Slide-Over Panel (RTL Left Edge / End) */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-r border-amber-500/25 bg-[#090F1E]/96 shadow-[0_0_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl transition-transform duration-300">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="quote-drawer-title" className="text-base font-extrabold text-white">
                لیست استعلام قیمت / پیش‌فاکتور
              </h2>
              <p className="text-xs text-slate-400 tabular-nums">
                {toPersianDigits(items.length)} قلم کالا · مجموع {toPersianDigits(totalUnits)} واحد
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن لیست استعلام قیمت"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedSummary ? (
            <div className="space-y-4">
                  <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/12 p-4 text-emerald-100">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-300">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>لیست استعلام قیمت شما ثبت شد</span>
                    </div>
                    <p className="mt-2 text-xs leading-6 text-emerald-100/90">
                      کارشناسان فروش کارگاه اسکوپان در کوتاه‌ترین زمان با شماره{' '}
                      <span className="font-bold tabular-nums">{toPersianDigits(phone)}</span> تماس می‌گیرند. همچنین می‌توانید خلاصه آماده زیر را مستقیماً در واتساپ ارسال یا کپی کنید.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-700/80 bg-slate-950/90 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-bold text-cyan-300">خلاصه آماده ارسال در واتساپ</span>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-xs font-bold text-cyan-200 transition-colors hover:bg-cyan-500/25 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>کپی متن</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre
                      data-testid="whatsapp-summary-preview"
                      className="whitespace-pre-wrap font-sans text-xs leading-6 text-slate-200"
                    >
                      {confirmedSummary}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
                        confirmedSummary
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-shimmer inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 transition-all hover:shadow-[0_0_24px_rgba(16,185,129,0.4)]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>ارسال مستقیم لیست در واتساپ</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetAfterSubmit}
                      className="inline-flex min-h-[42px] w-full items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-300 hover:border-amber-400/50 hover:text-white cursor-pointer"
                    >
                      شروع لیست استعلام جدید
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/80 text-slate-500">
                    <ClipboardList className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-bold text-slate-200">
                    لیست استعلام قیمت شما خالی است
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
                    از بخش محصولات، اسکوپ‌ها و ملزومات مورد نیاز پروژه را به لیست اضافه کنید تا پیش‌فاکتور عمده برایتان صادر شود.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <ul className="space-y-3" data-testid="quote-items-list">
                    {items.map((item) => {
                      const product = products.find((p) => p.id === item.productId);
                      if (!product) return null;
                      return (
                        <li
                          key={item.productId}
                          className="rounded-xl border border-slate-800 bg-slate-900/75 p-3.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-bold text-white">{product.name}</h3>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {product.badgeText} · {product.unitLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.productId)}
                              aria-label={`حذف ${product.name}`}
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-3">
                            <span className="text-xs text-slate-400">تعداد ({product.unitLabel}):</span>
                            <div className="inline-flex items-center rounded-lg border border-slate-700 bg-slate-950">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.productId, item.quantity - 1)}
                                aria-label={`کاهش تعداد ${product.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-300 hover:text-amber-300 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-9 text-center text-xs font-extrabold text-amber-300 tabular-nums">
                                {toPersianDigits(item.quantity)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.productId, item.quantity + 1)}
                                aria-label={`افزایش تعداد ${product.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-slate-300 hover:text-amber-300 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Quote Submission Form */}
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-3.5 rounded-2xl border border-slate-800 bg-slate-950/80 p-4"
                  >
                    <h3 className="text-xs font-bold text-amber-300">
                      مشخصات جهت صدور پیش‌فاکتور فوری
                    </h3>

                    <div>
                      <label htmlFor="quote-name" className="mb-1 block text-xs font-medium text-slate-300">
                        نام یا نام مجموعه (اختیاری)
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="مثلاً مهندس رضایی / شرکت ساختمانی ..."
                        className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-phone" className="mb-1 block text-xs font-medium text-slate-300">
                          شماره تماس *
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          dir="ltr"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="09181234567"
                          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-left text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 tabular-nums"
                        />
                      </div>

                      <div>
                        <label htmlFor="quote-city" className="mb-1 block text-xs font-medium text-slate-300">
                          شهر پروژه *
                        </label>
                        <input
                          id="quote-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="اراک، تهران، اصفهان..."
                          className="w-full rounded-xl border border-slate-700/80 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/25"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shimmer inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 via-amber-400 to-orange-500 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_28px_rgba(245,158,11,0.35)] transition-all hover:shadow-[0_0_38px_rgba(245,158,11,0.55)] cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>ارسال لیست برای استعلام قیمت فوری</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          </aside>
        </div>
  );
}
