import React, { useState } from 'react';
import { Check, FileText, Plus, RotateCcw, Search } from 'lucide-react';
import {
  CATEGORIES,
  MATERIAL_FILTERS,
  MaterialFilterId,
  Product,
  ProductCategoryId,
} from '../data/products';
import { filterProducts, toPersianDigits } from '../utils/catalog';
import { TiltGlowCard } from './TiltGlowCard';
import { ProductVisual } from './ProductVisual';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: ProductCategoryId;
  activeMaterial: MaterialFilterId;
  onChangeCategory: (category: ProductCategoryId) => void;
  onChangeMaterial: (material: MaterialFilterId) => void;
  onOpenProductModal: (product: Product) => void;
  onAddToQuote: (product: Product) => void;
  onOpenSearch: () => void;
}

export function CatalogSection({
  products,
  activeCategory,
  activeMaterial,
  onChangeCategory,
  onChangeMaterial,
  onOpenProductModal,
  onAddToQuote,
  onOpenSearch,
}: CatalogSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = filterProducts(products, activeCategory, activeMaterial);
  const currentCategoryMeta = CATEGORIES.find((c) => c.id === activeCategory);

  const handleAddClick = (product: Product) => {
    onAddToQuote(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const getBadgeStyle = (category: Product['category']) => {
    if (category === 'skopan') {
      return 'border-amber-400/50 bg-amber-500/18 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.28)]';
    }
    if (category === 'partner') {
      return 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200 shadow-[0_0_14px_rgba(6,182,212,0.22)]';
    }
    return 'border-violet-400/40 bg-violet-500/15 text-violet-200';
  };

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold text-amber-400">کاتالوگ مهندسی و فروش عمده</p>
            <h2
              id="catalog-heading"
              className="mt-1.5 text-2xl font-black text-white sm:text-3xl lg:text-4xl"
            >
              محصولات و تجهیزات نما
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-400 tabular-nums">
              نمایش {toPersianDigits(filteredProducts.length)} محصول از {toPersianDigits(products.length)} قلم
            </span>
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-200 cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>جستجوی سریع کالا</span>
            </button>
          </div>
        </div>

        {/* Animated Category Tabs with Sliding Active Indicator */}
        <div
          role="tablist"
          aria-label="دسته‌بندی محصولات"
          className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800/90 bg-slate-950/75 p-1.5 backdrop-blur-md"
        >
          {CATEGORIES.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeCategory(tab.id)}
                className={`relative rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-l from-amber-400 via-amber-500 to-orange-500 text-slate-950 shadow-[0_0_24px_rgba(245,158,11,0.35)]'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Intro Description Banner */}
        {currentCategoryMeta?.intro && (
          <div
            key={currentCategoryMeta.id}
            className="mb-6 rounded-2xl border border-amber-500/25 bg-gradient-to-l from-amber-500/10 via-slate-900/80 to-cyan-500/10 px-5 py-4 text-sm leading-7 text-slate-200 backdrop-blur-md transition-all duration-300"
          >
            {currentCategoryMeta.intro}
          </div>
        )}

        {/* Material Filter Chips */}
        <div
          role="group"
          aria-label="فیلتر بر اساس مصالح نما"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          <span className="ml-2 text-xs font-semibold text-slate-400">فیلتر متریال:</span>
          {MATERIAL_FILTERS.map((chip) => {
            const isSelected = activeMaterial === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onChangeMaterial(chip.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.25)]'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center">
            <p className="text-base font-bold text-slate-200">
              محصولی با این ترکیب دسته و متریال یافت نشد.
            </p>
            <p className="mt-2 text-sm text-slate-400">
              برای مشاهده تمام اسکوپ‌ها و ملزومات نصب، فیلترها را بازنشانی کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeCategory('all');
                onChangeMaterial('all');
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/15 px-4 py-2.5 text-xs font-bold text-amber-200 transition-colors hover:bg-amber-500/25 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>نمایش همه محصولات</span>
            </button>
          </div>
        ) : (
          <div
            data-testid="product-grid"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <div key={product.id} className="h-full">
                  <TiltGlowCard className="h-full" innerClassName="flex flex-col p-5">
                    {/* Visual Thumbnail + Origin Badge */}
                    <div className="relative">
                      <ProductVisual
                        visualId={product.visualId}
                        name={product.name}
                        className="aspect-[16/10] w-full"
                      />
                      <span
                        className={`absolute top-3 right-3 z-20 rounded-lg border px-2.5 py-1 text-[11px] font-bold backdrop-blur-md ${getBadgeStyle(
                          product.category
                        )}`}
                      >
                        {product.badgeText}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="mt-4 flex flex-1 flex-col">
                      {/* Material Compatibility Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-cyan-300/90">
                        {product.materialLabels.map((label, i) => (
                          <React.Fragment key={label}>
                            {i > 0 && <span aria-hidden="true" className="text-slate-600">·</span>}
                            <span>{label}</span>
                          </React.Fragment>
                        ))}
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="text-slate-400">{product.unitLabel}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-extrabold text-white">
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-amber-300/90">
                        {product.subtitle}
                      </p>

                      <p className="mt-2.5 text-sm leading-6 text-slate-300">
                        {product.summary}
                      </p>

                      {/* Concise Spec Highlights */}
                      <ul className="mt-3.5 space-y-1.5 border-t border-slate-800/80 pt-3 text-xs text-slate-300">
                        {product.highlights.slice(0, 2).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Actions Footer */}
                      <div className="mt-5 grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => onOpenProductModal(product)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-bold text-slate-200 transition-all hover:border-cyan-400/60 hover:bg-slate-800 hover:text-cyan-200 whitespace-nowrap cursor-pointer"
                        >
                          <FileText className="h-3.5 w-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                          <span>مشاهده مشخصات فنی</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAddClick(product)}
                          className={`btn-shimmer inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                            isAdded
                              ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                              : 'bg-gradient-to-l from-amber-500 to-orange-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:shadow-[0_0_28px_rgba(245,158,11,0.45)]'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>به لیست اضافه شد</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>افزودن به لیست استعلام</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </TiltGlowCard>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
