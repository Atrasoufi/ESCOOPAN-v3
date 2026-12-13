import React from 'react';
import { Building2, Factory, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { COMPANY_INFO } from '../data/products';
import { TiltGlowCard } from './TiltGlowCard';
import { Reveal } from './Reveal';

const LOCATION_CARDS = [
  {
    id: 'office',
    label: 'دفتر مرکزی',
    value: COMPANY_INFO.officeAddress,
    note: 'پذیرش حضوری پیمانکاران، ارائه نمونه محصولات و ثبت قرارداد پروژه‌ها',
    icon: Building2,
    accent: 'text-amber-300 border-amber-400/35 bg-amber-500/15',
  },
  {
    id: 'workshop',
    label: 'کارگاه تولیدی',
    value: COMPANY_INFO.workshopAddress,
    note: 'خط پرس، فرم‌دهی CNC و کنترل کیفیت مستقیم ورق‌های گالوانیزه درجه‌یک',
    icon: Factory,
    accent: 'text-orange-300 border-orange-400/35 bg-orange-500/15',
  },
  {
    id: 'shipping',
    label: 'پوشش ارسال',
    value: COMPANY_INFO.shippingCoverage,
    note: 'ارسال مستقیم از کارگاه به باربری‌ها و پای کار در تمام استان‌ها',
    icon: Truck,
    accent: 'text-cyan-300 border-cyan-400/35 bg-cyan-500/15',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Brand Story */}
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold text-amber-400">شناخت مجموعه تولیدی اسکوپان</p>
            <h2
              id="about-heading"
              className="text-2xl font-black text-white sm:text-3xl lg:text-4xl"
            >
              درباره اسکوپان
            </h2>

            <div className="space-y-4 text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
              <p>
                اسکوپان یک مجموعه تولیدی و تأمین‌کننده تخصصی در حوزه تجهیزات مهار و اجرای نمای ساختمان است. ما با تمرکز بر کیفیت ساخت و شناخت دقیق نیازهای معماری و اجرایی، اسکوپ‌هایی تولید می‌کنیم که از نظر جنس، مقاومت و دقت ساخت در سطح درجه‌یک قرار دارند و برای انواع مصالح نما از جمله سنگ، آجر و سرامیک قابل استفاده‌اند.
              </p>
              <p>
                هدف ما این است که پیمانکاران، مهندسان ناظر و مجریان نما بتوانند تمام اقلام مورد نیاز خود را با اطمینان و در کوتاه‌ترین زمان تهیه کنند؛ به همین دلیل در کنار محصولات تولیدی اسکوپان، محصولات برندهای معتبر دیگر و متعلقات پرکاربردی نظیر بکسل اسکوپ و چسب یک‌دو‌سه را نیز عرضه می‌کنیم.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-slate-300">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>تضمین ضخامت واقعی ورق</span>
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>اراک، مرکز تولید و توزیع سراسری</span>
              </span>
            </div>
          </Reveal>

          {/* 3 Glowing Dark Glass Location & Logistics Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-5">
            {LOCATION_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.id} delayMs={index * 85} direction="right">
                  <TiltGlowCard innerClassName="p-5 sm:p-6" maxTilt={5}>
                    <div className="flex items-start gap-4">
                      <div
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${card.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-400">{card.label}</div>
                        <h3 className="mt-1 text-base font-extrabold text-white sm:text-lg">
                          {card.value}
                        </h3>
                        <p className="mt-1.5 text-xs leading-6 text-slate-300 sm:text-sm">
                          {card.note}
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
