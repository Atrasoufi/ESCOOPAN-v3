import React, { useState } from 'react';
import { BadgeCheck, Building2, Quote, ShieldCheck } from 'lucide-react';
import { ENDORSEMENTS, EndorsementItem, Lang, UI_TEXT, t } from '../i18n/translations';
import { Reveal } from './Reveal';
import { TiltGlowCard } from './TiltGlowCard';

interface EndorsementsSectionProps {
  lang: Lang;
}

function CraftsmanAvatar({ item, lang }: { item: EndorsementItem; lang: Lang }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isAmber = item.accent === 'amber';
  const showImage = Boolean(item.avatarUrl && item.avatarUrl.trim() && !imgFailed);

  const englishInitials = item.name.en
    .replace(/^(Master|Eng\.|Arch\.)\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  const avatarText = lang === 'en' ? englishInitials : item.initials;

  return (
    <div
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 p-0.5 shadow-lg ${
        isAmber
          ? 'border-amber-400/55 bg-gradient-to-br from-amber-500/25 via-orange-600/20 to-slate-900 shadow-amber-500/15'
          : 'border-cyan-400/55 bg-gradient-to-br from-cyan-500/25 via-sky-600/20 to-slate-900 shadow-cyan-500/15'
      }`}
    >
      {showImage ? (
        <img
          src={item.avatarUrl}
          alt={t(item.name, lang)}
          onError={() => setImgFailed(true)}
          className="h-full w-full rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <span
          aria-hidden="true"
          className={`flex h-full w-full items-center justify-center rounded-full text-sm font-black tracking-tight ${
            isAmber
              ? 'bg-slate-950/70 text-amber-200'
              : 'bg-slate-950/70 text-cyan-200'
          }`}
        >
          {avatarText}
        </span>
      )}
    </div>
  );
}

export function EndorsementsSection({ lang }: EndorsementsSectionProps) {
  return (
    <section id="endorsements" className="relative py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.08),rgba(6,182,212,0.06)_45%,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-cyan-400">
              <ShieldCheck className="h-4 w-4" />
              {t(UI_TEXT.endorsements.eyebrow, lang)}
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              {t(UI_TEXT.endorsements.title, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t(UI_TEXT.endorsements.subtitle, lang)}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {ENDORSEMENTS.map((item, idx) => {
            const isAmber = item.accent === 'amber';

            return (
              <Reveal key={item.id} delayMs={idx * 80} className="h-full">
                <TiltGlowCard className="h-full" innerClassName="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    {/* Top Craftsman Header & Verified Seal */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <CraftsmanAvatar item={item} lang={lang} />
                        <div>
                          <h3 className="text-base font-extrabold text-white sm:text-lg">
                            {t(item.name, lang)}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-amber-300/95 sm:text-sm">
                            {t(item.role, lang)}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                          isAmber
                            ? 'border-amber-500/35 bg-amber-500/10 text-amber-300'
                            : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-300'
                        }`}
                      >
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                        <span>{t(item.sealLabel, lang)}</span>
                      </span>
                    </div>

                    {/* Technical Quote */}
                    <div className="relative mt-5 rounded-2xl border border-slate-800/80 bg-slate-950/55 p-4 sm:p-5">
                      <Quote
                        aria-hidden="true"
                        className="mb-2 h-5 w-5 text-amber-400/50"
                      />
                      <p className="text-sm leading-7 text-slate-200">
                        «{t(item.quote, lang)}»
                      </p>
                    </div>
                  </div>

                  {/* Project Reference Footer */}
                  <div className="mt-5 flex items-center gap-2 border-t border-slate-800/80 pt-4 text-xs font-semibold text-slate-400">
                    <Building2 className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{t(item.project, lang)}</span>
                  </div>
                </TiltGlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
