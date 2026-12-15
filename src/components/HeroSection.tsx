import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Factory,
  Layers,
  PhoneCall,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Lang, LANG_META, UI_TEXT, t } from '../i18n/translations';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  lang: Lang;
}

type ClampShowcaseMode = 'butterfly' | 'z' | 'linear';

export function HeroSection({ lang }: HeroSectionProps) {
  const [showcaseMode, setShowcaseMode] = useState<ClampShowcaseMode>('butterfly');
  const [parallax, setParallax] = useState({ rx: 0, ry: 0 });
  const [canParallax, setCanParallax] = useState(false);

  const isRtl = LANG_META[lang].dir === 'rtl';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setCanParallax(finePointer.matches && !reducedMotion.matches);
    sync();
    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  const handleStageMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canParallax) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  const handleStageLeave = () => setParallax({ rx: 0, ry: 0 });

  const showcaseTabs: { id: ClampShowcaseMode; label: string }[] = [
    { id: 'butterfly', label: t(UI_TEXT.hero.showcaseTabButterfly, lang) },
    { id: 'z', label: t(UI_TEXT.hero.showcaseTabZ, lang) },
    { id: 'linear', label: t(UI_TEXT.hero.showcaseTabLinear, lang) },
  ];

  return (
    <section id="hero" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-bold text-amber-300 shadow-[0_0_25px_rgba(245,158,11,0.16)]">
                <Factory className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{t(UI_TEXT.hero.badge, lang)}</span>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <h1 className="mt-5 text-3xl font-black leading-[1.22] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
                <span className="block">{t(UI_TEXT.hero.titleLine1, lang)}</span>
                <span className="mt-1.5 block bg-gradient-to-r from-amber-300 via-orange-400 to-cyan-300 bg-clip-text text-transparent">
                  {t(UI_TEXT.hero.titleLine2, lang)}
                </span>
              </h1>
            </Reveal>

            <Reveal delayMs={130}>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                {t(UI_TEXT.hero.description, lang)}
              </p>
            </Reveal>

            <Reveal delayMs={190}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#catalog"
                  className="btn-shimmer inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_12px_34px_rgba(245,158,11,0.34)] transition hover:brightness-110"
                >
                  <Layers className="h-4.5 w-4.5 shrink-0" />
                  <span>{t(UI_TEXT.hero.ctaCatalog, lang)}</span>
                  {isRtl ? (
                    <ArrowLeft className="h-4 w-4 shrink-0" />
                  ) : (
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  )}
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-500/40 bg-slate-900/75 px-6 py-3.5 text-sm font-bold text-cyan-200 backdrop-blur-md transition hover:border-cyan-400 hover:bg-cyan-500/15 hover:text-white"
                >
                  <PhoneCall className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{t(UI_TEXT.hero.ctaContact, lang)}</span>
                </a>
              </div>
            </Reveal>

            {/* Key Direct Factory Highlights */}
            <Reveal delayMs={250}>
              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-7 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">
                    {t(UI_TEXT.hero.stat1Label, lang)}
                  </p>
                  <p className="mt-1 text-sm font-black text-amber-300">
                    {t(UI_TEXT.hero.stat1Value, lang)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">
                    {t(UI_TEXT.hero.stat2Label, lang)}
                  </p>
                  <p className="mt-1 text-sm font-black text-white">
                    {t(UI_TEXT.hero.stat2Value, lang)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">
                    {t(UI_TEXT.hero.stat3Label, lang)}
                  </p>
                  <p className="mt-1 text-sm font-black text-cyan-300">
                    {t(UI_TEXT.hero.stat3Value, lang)}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* 3D Interactive Architectural Stone & Clamp Showcase */}
          <div className="lg:col-span-6">
            <Reveal direction="scale" delayMs={120}>
              <div
                onMouseMove={handleStageMove}
                onMouseLeave={handleStageLeave}
                className="glow-card-shell rounded-3xl"
                data-active="true"
              >
                <div className="glow-card-ambient" aria-hidden="true" />
                <div className="glow-card-border" aria-hidden="true" />

                <div className="relative z-[1] overflow-hidden rounded-[inherit] border border-slate-700/70 bg-gradient-to-br from-[#0F1A31]/95 via-[#091122]/95 to-[#050811]/95 p-5 sm:p-7">
                  {/* Ambient radial glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-amber-500/18 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -start-24 h-64 w-64 rounded-full bg-cyan-500/18 blur-3xl"
                  />

                  {/* Showcase Top Header & Clamp Mode Selector */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-amber-300">
                      ESCOOPAN 3D-CAD
                    </span>
                    <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 p-1">
                      {showcaseTabs.map((tab) => {
                        const active = showcaseMode === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setShowcaseMode(tab.id)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                              active
                                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive 3D Layered Engineering Assembly */}
                  <div className="relative my-5 flex min-h-[300px] items-center justify-center sm:min-h-[340px]">
                    {/* Floating 3D Spec Pills at Varying Depths */}
                    <div className="animate-float-slow pointer-events-none absolute top-2 start-1 z-20 hidden items-center gap-1.5 rounded-xl border border-amber-400/40 bg-slate-950/85 px-3 py-1.5 text-[11px] font-bold text-amber-200 shadow-[0_8px_24px_rgba(245,158,11,0.25)] backdrop-blur-md sm:inline-flex">
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                      <span>{t(UI_TEXT.hero.pill1, lang)}</span>
                    </div>

                    <div className="animate-float-delayed pointer-events-none absolute top-14 end-1 z-20 hidden items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-slate-950/85 px-3 py-1.5 text-[11px] font-bold text-cyan-200 shadow-[0_8px_24px_rgba(6,182,212,0.25)] backdrop-blur-md sm:inline-flex">
                      <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{t(UI_TEXT.hero.pill2, lang)}</span>
                    </div>

                    <div className="animate-float-slow pointer-events-none absolute bottom-2 start-3 z-20 hidden items-center gap-1.5 rounded-xl border border-orange-400/40 bg-slate-950/85 px-3 py-1.5 text-[11px] font-bold text-orange-200 shadow-[0_8px_24px_rgba(234,88,12,0.25)] backdrop-blur-md sm:inline-flex">
                      <Factory className="h-3.5 w-3.5 text-orange-400" />
                      <span>{t(UI_TEXT.hero.pill3, lang)}</span>
                    </div>

                    {/* 3D Mouse-Parallax Assembly */}
                    <div
                      className="preserve-3d relative w-full max-w-[420px] transition-transform duration-200 ease-out"
                      style={{
                        transform: `perspective(1100px) rotateX(${parallax.rx}deg) rotateY(${parallax.ry}deg)`,
                      }}
                    >
                      <svg
                        viewBox="0 0 420 290"
                        role="img"
                        aria-label={t(UI_TEXT.hero.showcaseTitle, lang)}
                        className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.75)]"
                      >
                        <defs>
                          <linearGradient id="heroStoneFace" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#334155" />
                            <stop offset="45%" stopColor="#1E293B" />
                            <stop offset="100%" stopColor="#0F172A" />
                          </linearGradient>
                          <linearGradient id="heroStoneEdge" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#475569" />
                            <stop offset="100%" stopColor="#1E293B" />
                          </linearGradient>
                          <linearGradient id="heroMortar" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#0F172A" />
                            <stop offset="100%" stopColor="#020617" />
                          </linearGradient>
                          <linearGradient id="heroClampGold" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FEF08A" />
                            <stop offset="45%" stopColor="#F59E0B" />
                            <stop offset="100%" stopColor="#C2410C" />
                          </linearGradient>
                          <linearGradient id="heroSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#F8FAFC" />
                            <stop offset="50%" stopColor="#94A3B8" />
                            <stop offset="100%" stopColor="#334155" />
                          </linearGradient>
                        </defs>

                        {/* Backing Concrete Wall & Mortar Layer */}
                        <polygon
                          points="48,90 198,28 368,86 218,150"
                          fill="url(#heroMortar)"
                          stroke="#38BDF8"
                          strokeOpacity="0.45"
                          strokeWidth="1.2"
                        />
                        <polygon
                          points="48,90 218,150 218,176 48,116"
                          fill="#0B1224"
                          stroke="#1E293B"
                        />
                        <polygon
                          points="218,150 368,86 368,112 218,176"
                          fill="#0F172A"
                          stroke="#1E293B"
                        />

                        {/* Architectural Stone Facade Slab (Floating Upper Plane) */}
                        <g transform="translate(0, 62)">
                          <polygon
                            points="58,92 206,32 362,88 214,150"
                            fill="url(#heroStoneFace)"
                            stroke="#F59E0B"
                            strokeOpacity="0.55"
                            strokeWidth="1.4"
                          />
                          <polygon
                            points="58,92 214,150 214,182 58,124"
                            fill="url(#heroStoneEdge)"
                            stroke="#64748B"
                            strokeOpacity="0.5"
                          />
                          <polygon
                            points="214,150 362,88 362,120 214,182"
                            fill="#1E293B"
                            stroke="#475569"
                            strokeOpacity="0.5"
                          />
                          {/* Precision Kerf Slot */}
                          <line
                            x1="184"
                            y1="72"
                            x2="246"
                            y2="94"
                            stroke="#020617"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                          <line
                            x1="184"
                            y1="72"
                            x2="246"
                            y2="94"
                            stroke="#38BDF8"
                            strokeOpacity="0.8"
                            strokeWidth="1.5"
                            strokeDasharray="6 4"
                          />
                        </g>

                        {/* Dynamic Exclusive ESCOOPAN Metallic Clamp Model */}
                        {showcaseMode === 'butterfly' && (
                          <g transform="translate(10, -4)">
                            <polygon
                              points="132,124 196,102 212,122 152,150"
                              fill="url(#heroSteel)"
                              stroke="#F59E0B"
                              strokeWidth="1.4"
                            />
                            <polygon
                              points="286,124 222,102 206,122 266,150"
                              fill="url(#heroSteel)"
                              stroke="#F59E0B"
                              strokeWidth="1.4"
                            />
                            <polygon
                              points="194,96 224,96 232,158 186,158"
                              fill="url(#heroClampGold)"
                              stroke="#FEF08A"
                              strokeWidth="1.2"
                            />
                            <ellipse cx="168" cy="126" rx="7" ry="4" fill="#050811" stroke="#F59E0B" strokeWidth="1" />
                            <ellipse cx="250" cy="126" rx="7" ry="4" fill="#050811" stroke="#F59E0B" strokeWidth="1" />
                          </g>
                        )}

                        {showcaseMode === 'z' && (
                          <g transform="translate(8, -2)">
                            <polygon
                              points="126,144 192,118 220,130 154,158"
                              fill="url(#heroSteel)"
                              stroke="#F59E0B"
                              strokeWidth="1.4"
                            />
                            <polygon
                              points="192,118 220,130 242,88 214,76"
                              fill="url(#heroClampGold)"
                              stroke="#FEF08A"
                              strokeWidth="1.2"
                            />
                            <polygon
                              points="214,76 242,88 302,64 274,52"
                              fill="url(#heroSteel)"
                              stroke="#38BDF8"
                              strokeWidth="1.2"
                            />
                            <ellipse cx="170" cy="138" rx="8" ry="4" fill="#050811" stroke="#F59E0B" strokeWidth="1" />
                            <ellipse cx="262" cy="70" rx="8" ry="4" fill="#050811" stroke="#38BDF8" strokeWidth="1" />
                          </g>
                        )}

                        {showcaseMode === 'linear' && (
                          <g transform="translate(4, 2)">
                            <polygon
                              points="126,148 272,88 298,100 152,160"
                              fill="url(#heroSteel)"
                              stroke="#F59E0B"
                              strokeWidth="1.4"
                            />
                            <line
                              x1="146"
                              y1="148"
                              x2="278"
                              y2="94"
                              stroke="url(#heroClampGold)"
                              strokeWidth="6"
                              strokeLinecap="round"
                            />
                            <polygon
                              points="272,88 298,100 314,80 288,68"
                              fill="url(#heroClampGold)"
                              stroke="#FEF08A"
                              strokeWidth="1.1"
                            />
                            <circle cx="176" cy="136" r="4.5" fill="#050811" stroke="#38BDF8" strokeWidth="1" />
                            <circle cx="212" cy="121" r="4.5" fill="#050811" stroke="#38BDF8" strokeWidth="1" />
                            <circle cx="248" cy="106" r="4.5" fill="#050811" stroke="#38BDF8" strokeWidth="1" />
                          </g>
                        )}

                        {/* Glowing Vertical Anchor Vector */}
                        <line
                          x1="214"
                          y1="82"
                          x2="214"
                          y2="162"
                          stroke="#38BDF8"
                          strokeWidth="1.6"
                          strokeDasharray="4 4"
                        />
                        <circle cx="214" cy="158" r="5" fill="#F59E0B" />
                      </svg>
                    </div>
                  </div>

                  {/* Layer Legend */}
                  <div className="relative z-10 grid grid-cols-3 gap-2 border-t border-slate-800/80 pt-4 text-center text-[11px] font-semibold">
                    <div className="rounded-lg bg-slate-900/80 px-2 py-2 text-slate-300">
                      <span className="mb-1 block h-1 w-8 mx-auto rounded-full bg-slate-500" />
                      {t(UI_TEXT.hero.layerStone, lang)}
                    </div>
                    <div className="rounded-lg bg-slate-900/80 px-2 py-2 text-amber-300">
                      <span className="mb-1 block h-1 w-8 mx-auto rounded-full bg-amber-400" />
                      {t(UI_TEXT.hero.layerClamp, lang)}
                    </div>
                    <div className="rounded-lg bg-slate-900/80 px-2 py-2 text-cyan-300">
                      <span className="mb-1 block h-1 w-8 mx-auto rounded-full bg-cyan-400" />
                      {t(UI_TEXT.hero.layerMortar, lang)}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
