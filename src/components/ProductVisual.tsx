import React from 'react';
import { ProductVisualId } from '../data/products';

interface ProductVisualProps {
  visualId: ProductVisualId;
  name: string;
  className?: string;
}

export function ProductVisual({ visualId, name, className = '' }: ProductVisualProps) {
  const isSkopan = visualId.endsWith('-skopan');
  const isPartner = visualId.endsWith('-partner');

  const glowColor = isSkopan
    ? 'rgba(245, 158, 11, 0.22)'
    : isPartner
    ? 'rgba(6, 182, 212, 0.22)'
    : 'rgba(139, 92, 246, 0.22)';

  const accentStroke = isSkopan ? '#F59E0B' : isPartner ? '#38BDF8' : '#A78BFA';

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0E172A] via-[#091020] to-[#050811] ${className}`}
    >
      {/* Subtle Blueprint Grid + Ambient Metallic Spot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${glowColor}, transparent 68%)`,
        }}
      />

      <svg
        viewBox="0 0 320 200"
        role="img"
        aria-label={`تصویر صنعتی ${name}`}
        className="relative z-10 h-full w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-[1.04]"
      >
        <defs>
          <linearGradient id={`steel-${visualId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="35%" stopColor="#CBD5E1" />
            <stop offset="70%" stopColor="#64748B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id={`steelDark-${visualId}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id={`amber-${visualId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
          <linearGradient id={`cyan-${visualId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0E7490" />
          </linearGradient>
        </defs>

        {/* Technical Corner Ticks */}
        <g stroke={accentStroke} strokeOpacity="0.35" strokeWidth="1.2" fill="none">
          <path d="M18 32 L18 18 L32 18" />
          <path d="M288 18 L302 18 L302 32" />
          <path d="M18 168 L18 182 L32 182" />
          <path d="M288 182 L302 182 L302 168" />
        </g>

        {/* Ground Shadow Ellipse */}
        <ellipse cx="160" cy="166" rx="88" ry="13" fill="rgba(2,6,23,0.72)" />

        {visualId === 'butterfly-skopan' && (
          <g>
            {/* 3D Butterfly Galvanized Clamp */}
            <polygon
              points="78,94 146,72 162,92 100,126"
              fill={`url(#steel-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <polygon
              points="242,94 174,72 158,92 220,126"
              fill={`url(#steelDark-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            {/* Central Raised Structural Spine */}
            <polygon
              points="146,72 174,72 184,124 136,124"
              fill={`url(#amber-${visualId})`}
              stroke="#FEF08A"
              strokeWidth="1.1"
            />
            {/* Front Kerf Tongue */}
            <polygon
              points="136,124 184,124 175,152 145,152"
              fill={`url(#steel-${visualId})`}
              stroke="#E2E8F0"
              strokeWidth="1.1"
            />
            {/* Anchor Holes in Wings */}
            <ellipse cx="116" cy="98" rx="8" ry="5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="204" cy="98" rx="8" ry="5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <circle cx="160" cy="100" r="4.5" fill="#091020" />
          </g>
        )}

        {visualId === 'z-skopan' && (
          <g>
            {/* Precision Z-Profile Stepped Clamp */}
            <polygon
              points="64,132 134,104 166,118 96,148"
              fill={`url(#steel-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            <polygon
              points="134,104 166,118 190,74 158,60"
              fill={`url(#amber-${visualId})`}
              stroke="#FEF08A"
              strokeWidth="1.2"
            />
            <polygon
              points="158,60 190,74 258,48 226,35"
              fill={`url(#steel-${visualId})`}
              stroke="#F8FAFC"
              strokeWidth="1.2"
            />
            {/* Thickness edges */}
            <polygon points="64,132 96,148 96,155 64,139" fill="#334155" />
            <polygon points="190,74 258,48 258,56 190,82" fill="#475569" />
            {/* Lock Slots */}
            <ellipse cx="112" cy="126" rx="10" ry="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="212" cy="54" rx="9" ry="4" fill="#091020" stroke="#38BDF8" strokeWidth="1" />
          </g>
        )}

        {visualId === 'linear-skopan' && (
          <g>
            {/* Slim Architectural Linear / Grooved Brick Clamp */}
            <polygon
              points="64,126 220,62 248,74 92,138"
              fill={`url(#steel-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="1.3"
            />
            <polygon
              points="92,138 248,74 248,84 92,148"
              fill="#334155"
              stroke="#94A3B8"
              strokeWidth="0.9"
            />
            {/* Embossed Central Rib */}
            <line x1="86" y1="126" x2="226" y2="69" stroke="url(#amber-linear-skopan)" strokeWidth="5" strokeLinecap="round" />
            {/* Bent End Hook */}
            <polygon
              points="220,62 248,74 264,54 236,42"
              fill={`url(#amber-${visualId})`}
              stroke="#FEF08A"
              strokeWidth="1"
            />
            <circle cx="116" cy="116" r="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <circle cx="152" cy="101" r="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <circle cx="188" cy="86" r="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
          </g>
        )}

        {visualId === 'flat-skopan' && (
          <g>
            {/* Heavy-Duty Perforated Flat Clamp for Porcelain Slab */}
            <polygon
              points="76,108 188,58 248,92 136,144"
              fill={`url(#steel-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="1.5"
            />
            <polygon
              points="76,108 136,144 136,154 76,118"
              fill="#334155"
            />
            <polygon
              points="136,144 248,92 248,102 136,154"
              fill="#1E293B"
            />
            {/* Grip Teeth */}
            <polygon
              points="188,58 248,92 258,76 198,44"
              fill={`url(#amber-${visualId})`}
              stroke="#FEF08A"
              strokeWidth="1.1"
            />
            {/* 4 Perforation Lock Points */}
            <ellipse cx="128" cy="106" rx="8" ry="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="156" cy="93" rx="8" ry="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="158" cy="119" rx="8" ry="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
            <ellipse cx="186" cy="106" rx="8" ry="4.5" fill="#091020" stroke="#F59E0B" strokeWidth="1" />
          </g>
        )}

        {visualId === 'butterfly-partner' && (
          <g>
            {/* Economic Partner Butterfly Clamp (Cyan Steel Accent) */}
            <polygon
              points="84,96 148,76 162,96 106,126"
              fill={`url(#steel-${visualId})`}
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <polygon
              points="236,96 172,76 158,96 214,126"
              fill={`url(#steelDark-${visualId})`}
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <polygon
              points="148,76 172,76 178,130 142,130"
              fill={`url(#cyan-${visualId})`}
              stroke="#BAE6FD"
              strokeWidth="1"
            />
            <circle cx="122" cy="101" r="6" fill="#091020" stroke="#38BDF8" strokeWidth="1" />
            <circle cx="198" cy="101" r="6" fill="#091020" stroke="#38BDF8" strokeWidth="1" />
          </g>
        )}

        {visualId === 'wire-partner' && (
          <g>
            {/* Stainless 304 Spring Wire Clamp */}
            <path
              d="M92,134 C92,84 134,54 160,54 C186,54 228,84 228,134"
              fill="none"
              stroke={`url(#steel-${visualId})`}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path
              d="M92,134 C92,84 134,54 160,54 C186,54 228,84 228,134"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Loop Coil & Anchors */}
            <circle cx="160" cy="56" r="14" fill="none" stroke={`url(#cyan-${visualId})`} strokeWidth="6" />
            <path d="M92,134 L72,126 M228,134 L248,126" stroke="#E2E8F0" strokeWidth="7" strokeLinecap="round" />
            <circle cx="72" cy="126" r="4" fill="#38BDF8" />
            <circle cx="248" cy="126" r="4" fill="#38BDF8" />
          </g>
        )}

        {visualId === 'steel-cable' && (
          <g>
            {/* Braided Galvanized Steel Wire Rope Coil */}
            <ellipse
              cx="160"
              cy="104"
              rx="68"
              ry="42"
              fill="none"
              stroke={`url(#steel-${visualId})`}
              strokeWidth="11"
            />
            <ellipse
              cx="160"
              cy="104"
              rx="55"
              ry="32"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="7"
              strokeDasharray="10 5"
            />
            <ellipse
              cx="160"
              cy="104"
              rx="44"
              ry="24"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="4.5"
              strokeDasharray="7 4"
            />
            {/* Binding Bands */}
            <rect x="90" y="96" width="22" height="12" rx="4" fill="#F59E0B" />
            <rect x="208" y="96" width="22" height="12" rx="4" fill="#38BDF8" />
            {/* Free End Lead */}
            <path d="M212,134 Q246,144 266,120" fill="none" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
          </g>
        )}

        {visualId === 'glue-123' && (
          <g>
            {/* Activator Spray Can */}
            <rect
              x="164"
              y="56"
              width="58"
              height="98"
              rx="8"
              fill={`url(#steelDark-${visualId})`}
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <rect x="176" y="42" width="34" height="14" rx="4" fill="#CBD5E1" />
            <rect x="187" y="34" width="12" height="9" rx="2" fill="#F59E0B" />
            <rect x="172" y="84" width="42" height="44" rx="4" fill="#0B1120" stroke="#F59E0B" strokeWidth="1" />
            <text
              x="193"
              y="112"
              textAnchor="middle"
              fill="#FDE68A"
              fontSize="16"
              fontWeight="800"
            >
              123
            </text>

            {/* Cyanoacrylate Glue Bottle */}
            <path
              d="M104,90 L144,90 L148,150 Q148,155 142,155 L106,155 Q100,155 100,150 Z"
              fill={`url(#amber-${visualId})`}
              stroke="#FEF08A"
              strokeWidth="1.2"
            />
            <polygon points="116,90 132,90 127,64 121,64" fill="#E2E8F0" />
            <rect x="108" y="108" width="32" height="28" rx="3" fill="#091020" />
            <text x="124" y="126" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
              PRO
            </text>
          </g>
        )}

        {visualId === 'diamond-disc' && (
          <g>
            {/* Segmented Turbo Diamond Grooving Blade */}
            <circle
              cx="160"
              cy="102"
              r="58"
              fill={`url(#steel-${visualId})`}
              stroke="#F59E0B"
              strokeWidth="6"
              strokeDasharray="16 5"
            />
            <circle
              cx="160"
              cy="102"
              r="46"
              fill="#0F172A"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            {/* Cooling Vent Slots */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1="160"
                y1="102"
                x2={160 + Math.cos((deg * Math.PI) / 180) * 34}
                y2={102 + Math.sin((deg * Math.PI) / 180) * 34}
                stroke="#64748B"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ))}
            <circle cx="160" cy="102" r="20" fill={`url(#amber-${visualId})`} />
            <circle cx="160" cy="102" r="10" fill="#050811" stroke="#F8FAFC" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}
