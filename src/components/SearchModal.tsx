import React, { useEffect, useRef, useState } from 'react';
import { FileText, Plus, Search, X } from 'lucide-react';
import { Product } from '../data/products';
import { filterProducts } from '../utils/catalog';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
  onAddToQuote,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const results = filterProducts(products, 'all', 'all', query);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20 sm:p-6 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی زنده در محصولات اسکوپان"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-amber-500/35 bg-[#0B1120]/98 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
            <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3.5">
              <Search className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
              <label htmlFor="live-product-search" className="sr-only">
                جستجو در نام محصول، نوع اسکوپ یا مصالح نما
              </label>
              <input
                ref={inputRef}
                id="live-product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجو: اسکوپ پروانه‌ای، آجر نما، بکسل، چسب یک‌دو‌سه، سرامیک..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن جستجو"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  نتیجه‌ای برای «{query}» پیدا نشد.
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {results.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-transparent bg-slate-900/60 px-3.5 py-3 transition-colors hover:border-slate-700 hover:bg-slate-800/80"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">{item.name}</span>
                          <span className="text-[11px] font-semibold text-amber-300">
                            {item.badgeText}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-400">{item.subtitle}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSelectProduct(item);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 hover:border-cyan-400/60 cursor-pointer"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>مشخصات</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToQuote(item)}
                          className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>استعلام</span>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
  );
}
