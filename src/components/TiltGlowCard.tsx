import React, { useRef, useState, useEffect } from 'react';

interface TiltGlowCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  maxTilt?: number;
  active?: boolean;
}

export function TiltGlowCard({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 7,
  active = false,
}: TiltGlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanTilt(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -3px, 0)`,
      transition: 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setSpotlight({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      visible: true,
    });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
      transition: 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
    });
    setSpotlight((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-active={active ? 'true' : undefined}
      style={tiltStyle}
      className={`glow-card-shell group will-change-transform ${className}`}
    >
      <div className="glow-card-ambient" aria-hidden="true" />
      <div className="glow-card-border" aria-hidden="true" />
      <div
        className={`relative z-[1] h-full rounded-[inherit] glass-surface border border-slate-700/60 overflow-hidden ${innerClassName}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.visible ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(245, 158, 11, 0.14), rgba(56, 189, 248, 0.08) 42%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
