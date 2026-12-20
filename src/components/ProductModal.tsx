import React, { useEffect, useRef } from 'react';
import { Award, CheckCircle2, MessageCircle, Phone, ShieldCheck, X } from 'lucide-react';
import { Product } from '../data/products';
import { CONTACT_CONFIG, Lang, UI_TEXT, t } from '../i18n/translations';
import { buildWhatsappUrl } from '../utils/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  lang: Lang;
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ lang, product, onClose }: ProductModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!product) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const dialog = dialogRef.current;
    const getFocusable = () => Array.from(
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? []
    );
    (getFocusable()[0] ?? dialog)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key !== 'Tab') return;
      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        dialog?.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [product]);

  if (!product) return null;

  const productName = t(product.name, lang);
  const whatsappMessage = t(UI_TEXT.modal.whatsappPrefillPrefix, lang).replace(
    '{product}',
    productName
  );
  const whatsappHref = buildWhatsappUrl(whatsappMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/82 backdrop-blur-md transition-opacity"
      />

      <div className="glow-card-shell relative z-10 max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl" data-active="true">
        <div className="glow-card-ambient" aria-hidden="true" />
        <div className="glow-card-border" aria-hidden="true" />

        <div className="relative z-[1] flex max-h-[90vh] flex-col overflow-hidden rounded-[inherit] border border-slate-700/70 bg-[#080F1E]/95 backdrop-blur-xl">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 px-5 py-4 sm:px-7 sm:py-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/35 bg-amber-500/12 px-2.5 py-1 text-xs font-bold text-amber-300">
                  <Award className="h-3.5 w-3.5 text-amber-400" />
                  {t(UI_TEXT.catalog.exclusiveBadge, lang)}
                </span>
                {product.badge && (
                  <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-bold text-cyan-200">
                    {t(product.badge, lang)}
                  </span>
                )}
                <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                  {product.code}
                </span>
              </div>
              <h3
                id="product-modal-title"
                className="mt-2.5 text-xl font-black text-white sm:text-2xl"
              >
                {productName}
              </h3>
              <p className="mt-1 text-xs font-medium text-cyan-300/90 sm:text-sm">
                {t(product.subtitle, lang)}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={t(UI_TEXT.modal.closeAria, lang)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-300 transition hover:border-amber-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left/Start Visual & Highlights */}
              <div className="space-y-5 lg:col-span-5">
                <ProductVisual
                  visualId={product.visualId}
                  name={productName}
                  className="aspect-[16/10] w-full"
                />

                <p className="text-sm leading-relaxed text-slate-300">
                  {t(product.summary, lang)}
                </p>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    {t(UI_TEXT.modal.compatibleTitle, lang)}
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.materialTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200"
                      >
                        {t(tag, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right/End Engineering Spec Table & Highlights */}
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-extrabold text-white">
                    <ShieldCheck className="h-4 w-4 text-amber-400" />
                    {t(UI_TEXT.modal.specsTitle, lang)}
                  </h4>
                  <div className="mt-3 overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950/70">
                    <dl className="divide-y divide-slate-800/80">
                      {product.specs.map((row, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
                        >
                          <dt className="text-xs font-semibold text-slate-400 sm:col-span-5">
                            {t(row.label, lang)}
                          </dt>
                          <dd className="text-xs font-bold text-slate-100 sm:col-span-7 sm:text-sm">
                            {t(row.value, lang)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-white">
                    {t(UI_TEXT.modal.highlightsTitle, lang)}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {product.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                        <span>{t(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Consultation Box */}
                <div className="rounded-2xl border border-amber-500/25 bg-gradient-to-br from-amber-500/10 via-slate-900/90 to-cyan-500/10 p-4">
                  <p className="text-xs leading-relaxed text-slate-300">
                    {t(UI_TEXT.modal.consultationNote, lang)}
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shimmer inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-3 text-xs font-extrabold text-slate-950 shadow-[0_8px_24px_rgba(245,158,11,0.3)] transition hover:brightness-110 sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{t(UI_TEXT.modal.whatsappConsultBtn, lang)}</span>
                    </a>
                    <a
                      href={`tel:${CONTACT_CONFIG.phoneHref}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/12 px-4 py-3 text-xs font-bold text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white sm:text-sm"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span dir="ltr">{t(CONTACT_CONFIG.phoneDisplay, lang)}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
