import React from 'react';
import { Building2, Factory, MapPin, Truck } from 'lucide-react';
import { Lang, UI_TEXT, t } from '../i18n/translations';
import { Reveal } from './Reveal';
import { TiltGlowCard } from './TiltGlowCard';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const locations = [
    {
      id: 'head-office',
      icon: Building2,
      accent: 'amber' as const,
      title: t(UI_TEXT.about.headOfficeTitle, lang),
      address: t(UI_TEXT.about.headOfficeAddress, lang),
    },
    {
      id: 'workshop',
      icon: Factory,
      accent: 'cyan' as const,
      title: t(UI_TEXT.about.workshopTitle, lang),
      address: t(UI_TEXT.about.workshopAddress, lang),
    },
    {
      id: 'shipping',
      icon: Truck,
      accent: 'amber' as const,
      title: t(UI_TEXT.about.shippingTitle, lang),
      address: t(UI_TEXT.about.shippingAddress, lang),
    },
  ];

  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Exclusive Manufacturer Brand Story */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-amber-400">
                <Factory className="h-4 w-4" />
                {t(UI_TEXT.about.eyebrow, lang)}
              </span>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {t(UI_TEXT.about.title, lang)}
              </h2>
              <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
                {t(UI_TEXT.about.p1, lang)}
              </p>
              <p className="mt-4 text-sm leading-8 text-slate-300 sm:text-base">
                {t(UI_TEXT.about.p2, lang)}
              </p>
            </Reveal>
          </div>

          {/* 3 Glowing Arak & Nationwide/Regional Location Cards */}
          <div className="grid gap-4 lg:col-span-6">
            {locations.map((loc, idx) => {
              const Icon = loc.icon;
              const isAmber = loc.accent === 'amber';
              return (
                <Reveal key={loc.id} delayMs={idx * 80}>
                  <TiltGlowCard innerClassName="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                          isAmber
                            ? 'border-amber-500/35 bg-amber-500/12 text-amber-400'
                            : 'border-cyan-500/35 bg-cyan-500/12 text-cyan-400'
                        }`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-white">
                          {loc.title}
                        </h3>
                        <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed text-slate-300">
                          <MapPin className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                          <span>{loc.address}</span>
                        </p>
                      </div>
                    </div>
                  </TiltGlowCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
