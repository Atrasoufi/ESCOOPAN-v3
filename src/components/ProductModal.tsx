import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { Product } from '../data/products';
import { toPersianDigits } from '../utils/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToQuote: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToQuote }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-200"
      />

      {/* Modal Shell */}
      <div
        className="glow-card-shell relative z-10 max-h-[90vh] w-full max-w-3xl overflow-hidden transition-all duration-200"
        data-active="true"
      >
            <div className="glow-card-border" aria-hidden="true" />
            <div className="relative z-[1] flex max-h-[90vh] flex-col rounded-[inherit] border border-slate-700/80 bg-[#0B1120]/96 backdrop-blur-xl">
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
                <div>
                  <span className="text-xs font-bold text-amber-400">
                    {product.badgeText} · {product.unitLabel}
                  </span>
                  <h3
                    id="product-modal-title"
                    className="mt-1 text-xl font-black text-white sm:text-2xl"
                  >
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300">
                    {product.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بستن پنجره مشخصات فنی"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto px-5 py-5 sm:px-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                  <div className="md:col-span-5 space-y-4">
                    <ProductVisual
                      visualId={product.visualId}
                      name={product.name}
                      className="aspect-[4/3] w-full"
                    />
                    <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4">
                      <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-amber-300">
                        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                        <span>ویژگی‌های کلیدی اجرایی</span>
                      </div>
                      <ul className="space-y-2 text-xs leading-6 text-slate-300">
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <p className="text-sm leading-7 text-slate-300">{product.summary}</p>

                    {/* Technical Spec Table */}
                    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70">
                      <div className="border-b border-slate-800 bg-slate-900/90 px-4 py-2.5 text-xs font-bold text-slate-200">
                        جدول مشخصات فنی و بسته‌بندی
                      </div>
                      <dl className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                        {product.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:gap-3"
                          >
                            <dt className="font-semibold text-slate-400 sm:col-span-5">
                              {spec.label}
                            </dt>
                            <dd className="font-medium text-slate-100 tabular-nums sm:col-span-7">
                              {spec.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 bg-slate-950/80 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">تعداد ({product.unitLabel}):</span>
                  <div className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900">
                    <button
                      type="button"
                      onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                      aria-label="کاهش تعداد"
                      className="inline-flex h-9 w-9 items-center justify-center text-slate-300 hover:text-amber-300 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="min-w-10 text-center text-sm font-bold text-white tabular-nums">
                      {toPersianDigits(qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((prev) => prev + 1)}
                      aria-label="افزایش تعداد"
                      className="inline-flex h-9 w-9 items-center justify-center text-slate-300 hover:text-amber-300 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToQuote(product, qty);
                    onClose();
                  }}
                  className="btn-shimmer inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-extrabold text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-all hover:shadow-[0_0_32px_rgba(245,158,11,0.55)] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>افزودن به لیست استعلام قیمت</span>
                </button>
              </div>
            </div>
          </div>
        </div>
  );
}
