import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS, GUIDE_STEPS } from '../data/products';
import { TiltGlowCard } from './TiltGlowCard';
import { Reveal } from './Reveal';

export function GuideFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-bold text-cyan-400">مسیر سریع تأمین تجهیزات پروژه</p>
          <h2
            id="guide-heading"
            className="mt-1.5 text-2xl font-black text-white sm:text-3xl lg:text-4xl"
          >
            راهنمای انتخاب و سوالات متداول
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
            از انتخاب دقیق نوع اسکوپ تا ارسال مستقیم از کارگاه شهرک خودرو اراک، در سه گام ساده همراه پروژه شما هستیم.
          </p>
        </div>

        {/* 3-Step Glowing Connected Timeline */}
        <div className="relative mb-16">
          {/* Desktop Connecting Gradient Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-0.5 bg-gradient-to-l from-amber-500/70 via-orange-500/60 to-cyan-400/70 md:block"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GUIDE_STEPS.map((step, index) => (
              <Reveal key={step.step} delayMs={index * 90} className="h-full">
                <TiltGlowCard className="h-full" innerClassName="p-6" maxTilt={5}>
                  <div className="relative flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-amber-500/25 to-cyan-500/20 text-lg font-black text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.28)] tabular-nums">
                        {step.step}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        مرحله {step.step} از ۳
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-white sm:text-lg">
                      {step.step}. {step.title}
                    </h3>
                    <p className="text-sm leading-7 text-slate-300">
                      {step.description}
                    </p>
                  </div>
                </TiltGlowCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Animated FAQ Accordion */}
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
            <h3 className="text-xl font-extrabold text-white">سوالات متداول پیمانکاران و کارفرمایان</h3>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="glow-card-shell transition-all"
                  data-active={isOpen ? 'true' : undefined}
                >
                  <div className="glow-card-border" aria-hidden="true" />
                  <div className="relative z-[1] rounded-[inherit] border border-slate-800/90 bg-slate-900/75 backdrop-blur-md">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right transition-colors hover:text-amber-200 sm:px-6 cursor-pointer"
                    >
                      <span className="text-sm font-bold text-slate-100 sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-amber-400 transition-transform duration-250 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-800/80 px-5 py-4 text-sm leading-8 text-slate-300 sm:px-6">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
