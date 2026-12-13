import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Layers, PhoneCall, ShieldCheck, Wrench } from 'lucide-react';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onExploreSkopan: () => void;
  onJumpContact: () => void;
}

type ShowcaseMaterial = 'stone' | 'brick' | 'ceramic';

const SHOWCASE_MODES: Record<
  ShowcaseMaterial,
  {
    label: string;
    slabTitle: string;
    clampTitle: string;
    thickness: string;
    slabGradStart: string;
    slabGradMid: string;
    slabGradEnd: string;
    accentLine: string;
  }
> = {
  stone: {
    label: 'سنگ نما',
    slabTitle: 'پلاک سنگ تراورتن / گرانیت',
    clampTitle: 'اسکوپ پروانه‌ای ضخیم اسکوپان',
    thickness: 'ورق ۰.۷ میلی‌متر گالوانیزه گرم',
    slabGradStart: '#475569',
    slabGradMid: '#334155',
    slabGradEnd: '#1E293B',
    accentLine: '#F59E0B',
  },
  brick: {
    label: 'آجر نما',
    slabTitle: 'پلاک آجر نسوز معماری',
    clampTitle: 'اسکوپ خطی و شیاری اسکوپان',
    thickness: 'پروفیل ظریف بدون آسیب به بندکشی',
    slabGradStart: '#7C2D12',
    slabGradMid: '#6C2814',
    slabGradEnd: '#431407',
    accentLine: '#FB923C',
  },
  ceramic: {
    label: 'سرامیک',
    slabTitle: 'سرامیک پرسلان و اسلب نما',
    clampTitle: 'اسکوپ Z و تخت مقاوم اسکوپان',
    thickness: 'قفل مکانیکی چندنقطه‌ای در ملات',
    slabGradStart: '#334155',
    slabGradMid: '#1E293B',
    slabGradEnd: '#0F172A',
    accentLine: '#38BDF8',
  },
};

export function HeroSection({ onExploreSkopan, onJumpContact }: HeroSectionProps) {
  const [activeMaterial, setActiveMaterial] = useState<ShowcaseMaterial>('stone');
  const [parallax, setParallax] = useState({ rx: 6, ry: -8 });
  const [canParallax, setCanParallax] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanParallax(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  const handleStageMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canParallax || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: Number((-py * 18).toFixed(2)),
      ry: Number((px * 22).toFixed(2)),
    });
  };

  const handleStageMouseLeave = () => {
    setParallax({ rx: 6, ry: -8 });
  };

  const mode = SHOWCASE_MODES[activeMaterial];

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Ambient Radial Industrial Glows */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-24 right-1/4 h-[420px] w-[420px] rounded-full bg-amber-500/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute bottom-0 left-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/14 blur-[120px]"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Right Column (RTL Start): Editorial Engineering Copy */}
        <Reveal className="lg:col-span-6 space-y-6">
          {/* Floating Glowing Pill Badge */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-amber-400/35 bg-slate-900/80 px-3.5 py-2 text-[11px] font-semibold text-amber-200 shadow-[0_0_24px_rgba(245,158,11,0.18)] backdrop-blur-md sm:px-4 sm:text-xs">
            <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="leading-snug">تولید مستقیم کارگاه شهرک خودرو اراک • ارسال سراسری</span>
          </div>

          {/* Headline */}
          <h1 className="text-2xl font-black leading-[1.35] tracking-tight sm:text-4xl lg:text-[2.85rem] [text-wrap:balance]">
            <span className="bg-gradient-to-l from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              اسکوپان |{' '}
            </span>
            <span className="bg-gradient-to-l from-amber-300 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              مهار مهندسی و ایمن
            </span>{' '}
            <span className="bg-gradient-to-l from-slate-100 via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
              برای سنگ، آجر و سرامیک
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-xl text-sm leading-8 text-slate-300 sm:text-lg">
            تولیدکننده تخصصی اسکوپ‌های باکیفیت با تمرکز بر دوام، ایمنی و هماهنگی دقیق با اصول معماری نما؛ همراه با تأمین تجهیزات مکمل و برندهای معتبر در سراسر کشور.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <button
              type="button"
              onClick={onExploreSkopan}
              className="btn-shimmer inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-l from-amber-500 via-amber-400 to-orange-500 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_32px_rgba(245,158,11,0.38)] transition-all hover:scale-[1.015] hover:shadow-[0_0_44px_rgba(245,158,11,0.55)] sm:px-6 whitespace-nowrap cursor-pointer"
            >
              <span>مشاهده محصولات تولیدی اسکوپان</span>
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onJumpContact}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-cyan-400/35 bg-slate-900/75 px-5 py-3 text-sm font-bold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-300/70 hover:bg-slate-800/85 hover:text-cyan-200 whitespace-nowrap cursor-pointer"
            >
              <PhoneCall className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
              <span>استعلام قیمت عمده و مشاوره فنی</span>
            </button>
          </div>

          {/* Quiet Typographic Trust Metadata */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/90 pt-5 text-xs font-medium text-slate-400 sm:text-sm">
            <span>کنترل کیفیت مستقیم کارگاه</span>
            <span aria-hidden="true" className="text-amber-500/70">·</span>
            <span>تأمین یکپارچه اسکوپ، بکسل و چسب</span>
            <span aria-hidden="true" className="text-cyan-500/70">·</span>
            <span>ارسال به تمام پروژه‌های کشور</span>
          </div>
        </Reveal>

        {/* Left Column (RTL End): Interactive 3D Layered Architectural Clamp Centerpiece */}
        <Reveal delayMs={100} direction="scale" className="lg:col-span-6">
          <div
            ref={stageRef}
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
            className="glow-card-shell group relative mx-auto max-w-xl"
            data-active="true"
          >
            <div className="glow-card-ambient" aria-hidden="true" />
            <div className="glow-card-border" aria-hidden="true" />

            <div className="relative z-[1] rounded-[inherit] border border-slate-700/70 bg-gradient-to-b from-[#0E172C]/92 to-[#070C1A]/95 p-5 sm:p-7 backdrop-blur-xl">
              {/* Showcase Top Bar: Interactive Facade Material Switcher */}
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Layers className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>پیش‌نمایش مهندسی اتصال سه‌بعدی</span>
                </div>
                <div
                  role="tablist"
                  aria-label="انتخاب مصالح پیش‌نمایش سه‌بعدی"
                  className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950/80 p-1"
                >
                  {(Object.keys(SHOWCASE_MODES) as ShowcaseMaterial[]).map((key) => {
                    const isSelected = activeMaterial === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveMaterial(key)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-l from-amber-500 to-orange-500 text-slate-950 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {SHOWCASE_MODES[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3D Perspective Stage */}
              <div
                className="relative flex min-h-[320px] items-center justify-center py-4 sm:min-h-[360px]"
                style={{ perspective: '1100px' }}
              >
                {/* Floating Spec Pill 1 (Top Right) */}
                <div className="animate-float-slow pointer-events-none absolute top-2 right-1 z-30 rounded-full border border-amber-400/40 bg-[#0B1325]/92 px-3.5 py-1.5 text-xs font-bold text-amber-200 shadow-[0_8px_24px_rgba(245,158,11,0.22)] backdrop-blur-md">
                  متریال درجه‌یک
                </div>

                {/* Floating Spec Pill 2 (Bottom Left) */}
                <div className="animate-float-delayed pointer-events-none absolute bottom-3 left-1 z-30 rounded-full border border-cyan-400/45 bg-[#0B1325]/92 px-3.5 py-1.5 text-xs font-bold text-cyan-200 shadow-[0_8px_24px_rgba(6,182,212,0.24)] backdrop-blur-md">
                  مهار ایمن نما
                </div>

                {/* Floating Spec Pill 3 (Top Left) */}
                <div className="animate-float-delayed pointer-events-none absolute top-10 left-2 z-30 hidden rounded-full border border-orange-400/40 bg-[#0B1325]/92 px-3.5 py-1.5 text-xs font-bold text-orange-200 shadow-[0_8px_24px_rgba(234,88,12,0.22)] backdrop-blur-md sm:block">
                  تولید اختصاصی
                </div>

                {/* Mouse-Reactive 3D Layered Assembly */}
                <div
                  className="preserve-3d relative h-[270px] w-full max-w-[420px] transition-transform duration-200 ease-out"
                  style={{
                    transform: `rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg)`,
                  }}
                >
                  {/* Depth Layer 1: Blueprint Technical Backplate */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-4 rounded-2xl border border-cyan-500/20 bg-slate-950/60"
                    style={{ transform: 'translateZ(-24px)' }}
                  >
                    <svg viewBox="0 0 380 230" className="h-full w-full opacity-55">
                      <defs>
                        <pattern id="heroMiniGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                          <path
                            d="M 24 0 L 0 0 0 24"
                            fill="none"
                            stroke="rgba(56,189,248,0.18)"
                            strokeWidth="0.7"
                          />
                        </pattern>
                      </defs>
                      <rect width="380" height="230" fill="url(#heroMiniGrid)" />
                      <circle cx="190" cy="115" r="78" fill="none" stroke="rgba(245,158,11,0.25)" strokeDasharray="4 6" />
                      <line x1="20" y1="115" x2="360" y2="115" stroke="rgba(56,189,248,0.2)" strokeDasharray="3 5" />
                      <line x1="190" y1="15" x2="190" y2="215" stroke="rgba(56,189,248,0.2)" strokeDasharray="3 5" />
                    </svg>
                  </div>

                  {/* Depth Layer 2: Isometric Architectural Slab + Mortar Bed */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <svg
                      viewBox="0 0 420 270"
                      className="h-full w-full drop-shadow-[0_24px_34px_rgba(0,0,0,0.68)]"
                      role="img"
                      aria-label={`شمای سه‌بعدی اتصال ${mode.clampTitle} روی ${mode.slabTitle}`}
                    >
                      <defs>
                        <linearGradient id="facadeSlabFace" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={mode.slabGradStart} />
                          <stop offset="55%" stopColor={mode.slabGradMid} />
                          <stop offset="100%" stopColor={mode.slabGradEnd} />
                        </linearGradient>
                        <linearGradient id="mortarBed" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#1E293B" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="clampMetalBody" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#F8FAFC" />
                          <stop offset="32%" stopColor="#CBD5E1" />
                          <stop offset="68%" stopColor="#94A3B8" />
                          <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                        <linearGradient id="clampGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FEF08A" />
                          <stop offset="50%" stopColor="#F59E0B" />
                          <stop offset="100%" stopColor="#EA580C" />
                        </linearGradient>
                      </defs>

                      {/* Rear Concrete / Mortar Anchor Zone */}
                      <polygon
                        points="55,148 185,95 255,128 125,185"
                        fill="url(#mortarBed)"
                        stroke="rgba(56,189,248,0.35)"
                        strokeWidth="1.2"
                      />
                      <polygon
                        points="55,148 125,185 125,212 55,175"
                        fill="#090F1E"
                        stroke="rgba(56,189,248,0.22)"
                        strokeWidth="1"
                      />

                      {/* Facade Material Slab (Stone / Brick / Ceramic) */}
                      <polygon
                        points="178,56 348,120 348,202 178,138"
                        fill="url(#facadeSlabFace)"
                        stroke="rgba(226,232,240,0.38)"
                        strokeWidth="1.4"
                      />
                      {/* Slab Top Bevel */}
                      <polygon
                        points="178,56 204,44 374,108 348,120"
                        fill={mode.slabGradStart}
                        stroke="rgba(248,250,252,0.45)"
                        strokeWidth="1.2"
                      />
                      {/* Slab Side Thickness */}
                      <polygon
                        points="348,120 374,108 374,190 348,202"
                        fill="#0F172A"
                        stroke="rgba(148,163,184,0.35)"
                        strokeWidth="1.2"
                      />

                      {/* Subtle Material Surface Lines */}
                      {activeMaterial === 'stone' && (
                        <g stroke="rgba(226,232,240,0.16)" strokeWidth="1" fill="none">
                          <path d="M196 86 Q252 100 330 134" />
                          <path d="M192 118 Q264 134 338 168" />
                          <path d="M214 68 Q272 95 344 126" />
                        </g>
                      )}
                      {activeMaterial === 'brick' && (
                        <g stroke="rgba(254,215,170,0.24)" strokeWidth="1.2">
                          <line x1="178" y1="84" x2="348" y2="148" />
                          <line x1="178" y1="112" x2="348" y2="176" />
                          <line x1="234" y1="77" x2="234" y2="105" />
                          <line x1="292" y1="99" x2="292" y2="127" />
                          <line x1="262" y1="115" x2="262" y2="143" />
                        </g>
                      )}
                      {activeMaterial === 'ceramic' && (
                        <g stroke="rgba(56,189,248,0.24)" strokeWidth="1">
                          <line x1="262" y1="88" x2="262" y2="170" />
                          <line x1="194" y1="92" x2="332" y2="144" strokeDasharray="6 4" />
                        </g>
                      )}

                      {/* Precision Saw-Cut Kerf Slot */}
                      <polygon
                        points="226,75 244,67 282,81 264,89"
                        fill="#020617"
                        stroke={mode.accentLine}
                        strokeWidth="1.4"
                      />

                      {/* Metallic Skopan Clamp Locked into Slab & Mortar */}
                      <g filter="drop-shadow(0 8px 14px rgba(0,0,0,0.65))">
                        {/* Anchor wing entering mortar bed */}
                        <polygon
                          points="102,136 168,108 195,121 130,151"
                          fill="url(#clampMetalBody)"
                          stroke="url(#clampGoldRim)"
                          strokeWidth="1.6"
                        />
                        {/* Perforation lock holes in wing */}
                        <ellipse cx="132" cy="136" rx="6" ry="3.2" fill="#0B1120" stroke="#F59E0B" strokeWidth="0.9" />
                        <ellipse cx="155" cy="126" rx="6" ry="3.2" fill="#0B1120" stroke="#F59E0B" strokeWidth="0.9" />

                        {/* Vertical structural bend bridge */}
                        <polygon
                          points="168,108 195,121 232,102 206,90"
                          fill="url(#clampGoldRim)"
                          stroke="#FEF08A"
                          strokeWidth="1"
                        />

                        {/* Locking tooth gripping inside kerf */}
                        <polygon
                          points="206,90 232,102 267,85 241,73"
                          fill="url(#clampMetalBody)"
                          stroke="#F8FAFC"
                          strokeWidth="1.2"
                        />
                        {/* Specular gleam highlight */}
                        <line x1="173" y1="109" x2="207" y2="92" stroke="#FFFFFF" strokeWidth="2" opacity="0.85" />
                      </g>

                      {/* Engineering Anchor Callout Vector */}
                      <g stroke={mode.accentLine} strokeWidth="1.2" fill="none">
                        <circle cx="236" cy="84" r="14" strokeDasharray="3 3" opacity="0.85" />
                        <path d="M248 73 L285 45 L344 45" opacity="0.8" />
                      </g>
                      <circle cx="236" cy="84" r="3" fill={mode.accentLine} />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Bottom Engineering Readout Strip */}
              <div className="mt-2 grid grid-cols-1 gap-2 rounded-xl border border-slate-800/90 bg-slate-950/75 px-4 py-3 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-medium text-slate-400">قطعه مهار پیشنهادی</div>
                  <div className="mt-0.5 text-sm font-bold text-amber-300">{mode.clampTitle}</div>
                </div>
                <div className="sm:border-r sm:border-slate-800 sm:pr-4">
                  <div className="text-[11px] font-medium text-slate-400">مشخصه اجرایی</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-cyan-200">
                    <Wrench className="h-3.5 w-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                    <span>{mode.thickness}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
