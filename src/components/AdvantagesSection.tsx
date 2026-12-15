import React from 'react';
import { Factory, Globe2, Layers3, ShieldCheck, Wrench } from 'lucide-react';
import { ADVANTAGES, FACTORY_METRICS, Lang, UI_TEXT, t } from '../i18n/translations';
import { Reveal } from './Reveal';
import { TiltGlowCard } from './TiltGlowCard';

interface AdvantagesSectionProps {
  lang: Lang;
}

const ADVANTAGE_ICONS = [Factory, ShieldCheck, Wrench];
const METRIC_ICONS = [Factory, ShieldCheck, Layers3, Globe2];

export function AdvantagesSection({ lang }: AdvantagesSectionProps) {
  return (
    <section className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Glowing 4-Stat Engineering Standards & Factory Metrics Strip */}
        <Reveal>
          <div
            aria-label={t(UI_TEXT.advantages.metricsHeading, lang)}
            className="mb-16 rounded-3xl border border-slate-800/90 bg-gradient-to-r from-[#0B1325]/90 via-[#0E182E]/90 to-[#0A1324]/90 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-4"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FACTORY_METRICS.map((metric, idx) => {
                const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
                const isAmber = idx % 2 === 0;
                return (
                  <div
                    key={metric.id}
                    className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/65 p-4 transition-colors hover:border-amber-500/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`text-2xl font-black tracking-tight tabular-nums ${
                          isAmber
                            ? 'bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent'
                            : 'bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent'
                        }`}
                      >
                        {t(metric.value, lang)}
                      </span>
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                          isAmber
                            ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                            : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                    </div>
                    <h3 className="mt-3 text-sm font-extrabold text-white">
                      {t(metric.label, lang)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {t(metric.detail, lang)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Core Advantages Header */}
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-400">
              <Factory className="h-4 w-4" />
              {t(UI_TEXT.advantages.eyebrow, lang)}
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              {t(UI_TEXT.advantages.title, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {t(UI_TEXT.advantages.subtitle, lang)}
            </p>
          </div>
        </Reveal>

        {/* 3 Glowing 3D Advantage Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
            const isCyan = idx === 1;
            return (
              <Reveal key={item.id} delayMs={idx * 80} className="h-full">
                <TiltGlowCard className="h-full" innerClassName="flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${
                          isCyan
                            ? 'border-cyan-500/35 bg-cyan-500/12 text-cyan-300'
                            : 'border-amber-500/35 bg-amber-500/12 text-amber-300'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <span
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                          isCyan
                            ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                            : 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                        }`}
                      >
                        {t(item.highlight, lang)}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-extrabold text-white">
                      {t(item.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-slate-300">
                      {t(item.description, lang)}
                    </p>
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
