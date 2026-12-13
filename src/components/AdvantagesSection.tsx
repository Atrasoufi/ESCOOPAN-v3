import React from 'react';
import { Factory, Layers3, Truck } from 'lucide-react';
import { ADVANTAGES } from '../data/products';
import { TiltGlowCard } from './TiltGlowCard';
import { Reveal } from './Reveal';

const ICONS = [Factory, Layers3, Truck];

export function AdvantagesSection() {
  return (
    <section
      aria-labelledby="advantages-heading"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold text-amber-400">مزیت‌های رقابتی اسکوپان</p>
            <h2
              id="advantages-heading"
              className="mt-1 text-2xl font-extrabold text-white sm:text-3xl"
            >
              چرا پیمانکاران و مهندسان نما اسکوپان را انتخاب می‌کنند؟
            </h2>
          </div>
          <p className="text-sm text-slate-400">
            تلفیق دقت ساخت کارگاهی، استاندارد معماری و تأمین یکپارچه
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ADVANTAGES.map((item, idx) => {
            const Icon = ICONS[idx] ?? Factory;
            return (
              <Reveal key={item.id} delayMs={idx * 90} className="h-full">
                <TiltGlowCard className="h-full" innerClassName="p-6 sm:p-7">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/35 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-cyan-500/15 text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.2)] transition-transform duration-300 group-hover:-translate-y-1">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <span className="text-xl font-black text-slate-600 tabular-nums transition-colors group-hover:text-cyan-400/80">
                          {item.index}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {item.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-800/90 pt-3.5 text-xs font-semibold text-cyan-300">
                      {item.metric}
                    </div>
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
