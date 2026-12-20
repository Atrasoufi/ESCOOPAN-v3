import React, { useMemo, useState } from 'react';
import { Award, ArrowLeft, ArrowRight, FileSpreadsheet, Layers } from 'lucide-react';
import { ApplicationCategory, Product, PRODUCTS } from '../data/products';
import { Lang, LANG_META, UI_TEXT, t } from '../i18n/translations';
import { filterProductsByCategory, toLocalizedDigits } from '../utils/catalog';
import { ProductVisual } from './ProductVisual';
import { Reveal } from './Reveal';
import { TiltGlowCard } from './TiltGlowCard';

interface CatalogSectionProps {
  lang: Lang;
  onSelectProduct: (product: Product) => void;
}

const APPLICATION_TABS: ApplicationCategory[] = [
  'all',
  'stone',
  'brick',
  'ceramic',
  'accessories',
];

export function CatalogSection({ lang, onSelectProduct }: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ApplicationCategory>('all');
  const isRtl = LANG_META[lang].dir === 'rtl';

  const filteredProducts = useMemo(
    () => filterProductsByCategory(PRODUCTS, activeCategory),
    [activeCategory]
  );

  return (
    <section id="catalog" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-400">
                <Layers className="h-4 w-4" />
                {t(UI_TEXT.catalog.eyebrow, lang)}
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {t(UI_TEXT.catalog.title, lang)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {t(UI_TEXT.catalog.subtitle, lang)}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-800/90 bg-slate-900/75 px-4 py-2.5 text-xs font-semibold text-slate-300 lg:self-auto">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.9)]" />
              <span className="tabular-nums text-white font-bold">
                {toLocalizedDigits(filteredProducts.length, lang)}
              </span>
              <span>{t(UI_TEXT.catalog.productsCountSuffix, lang)}</span>
            </div>
          </div>
        </Reveal>

        {/* Application Filter Tabs */}
        <Reveal delayMs={80}>
          <div
            aria-label={t(UI_TEXT.catalog.title, lang)}
            className="mt-8 flex flex-wrap items-center gap-2.5 rounded-2xl border border-slate-800/80 bg-slate-900/55 p-2.5 backdrop-blur-md"
          >
            {APPLICATION_TABS.map((category) => {
              const isSelected = activeCategory === category;
              const tabCount = filterProductsByCategory(PRODUCTS, category).length;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-[0_8px_24px_rgba(245,158,11,0.32)]'
                      : 'border border-transparent bg-slate-950/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span>{t(UI_TEXT.catalog.tabs[category], lang)}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${
                      isSelected
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-slate-800/90 text-slate-400'
                    }`}
                  >
                    {toLocalizedDigits(tabCount, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Exclusive ESCOOPAN Product Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <Reveal key={product.id} delayMs={Math.min(index * 55, 220)} className="h-full">
              <TiltGlowCard className="h-full" innerClassName="flex flex-col p-4">
                {/* Exclusive Manufacturer Badge & Code */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                    <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{t(UI_TEXT.catalog.exclusiveBadge, lang)}</span>
                  </span>
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300/90">
                    {product.code}
                  </span>
                </div>

                {/* Product 3D-Styled SVG Visual */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  aria-label={`${t(UI_TEXT.catalog.viewSpecsBtn, lang)} — ${t(product.name, lang)}`}
                  className="block w-full text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-xl"
                >
                  <ProductVisual
                    visualId={product.visualId}
                    name={t(product.name, lang)}
                    className="aspect-[16/10] w-full"
                  />
                </button>

                {/* Product Body */}
                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="text-base font-extrabold leading-snug text-white">
                    {t(product.name, lang)}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-300/90">
                    {t(product.subtitle, lang)}
                  </p>
                  {product.badge && (
                    <span className="mt-2 inline-flex w-fit rounded-md border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 text-[11px] font-bold text-cyan-200">
                      {t(product.badge, lang)}
                    </span>
                  )}
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-300">
                    {t(product.summary, lang)}
                  </p>

                  {/* Compatible Material Tags */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {product.materialTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                      >
                        {t(tag, lang)}
                      </span>
                    ))}
                  </div>

                  {/* Single Crisp Action Button: View Technical Specs */}
                  <div className="mt-5 pt-3 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-500/18 via-orange-500/15 to-cyan-500/15 px-3.5 py-2.5 text-xs font-extrabold text-amber-200 transition-all hover:border-amber-400 hover:from-amber-500 hover:to-orange-600 hover:text-slate-950 hover:shadow-[0_10px_28px_rgba(245,158,11,0.3)]"
                    >
                      <FileSpreadsheet className="h-4 w-4 shrink-0" />
                      <span>{t(UI_TEXT.catalog.viewSpecsBtn, lang)}</span>
                      {isRtl ? (
                        <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      )}
                    </button>
                  </div>
                </div>
              </TiltGlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
