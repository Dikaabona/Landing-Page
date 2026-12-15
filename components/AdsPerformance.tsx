import React, { useId, useState } from 'react';
import { TrendingUp, Users, DollarSign, UserCheck } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface MetricItem {
  id: string;
  label: string;
  prefix?: string;
  value: string;
  suffix: string;
  sublabel?: { id: string; en: string };
  icon: React.ComponentType<{ size?: number; className?: string }>;
  accentText: string;
}

const METRICS: MetricItem[] = [
  {
    id: 'ad-spending',
    label: 'Ad Spending',
    prefix: 'Rp',
    value: '750 Mio',
    suffix: '+',
    icon: TrendingUp,
    accentText: 'text-yellow-400',
  },
  {
    id: 'total-impression',
    label: 'Total Impression',
    value: '87 Mio',
    suffix: '+',
    icon: Users,
    accentText: 'text-sky-300',
  },
  {
    id: 'revenue-ads',
    label: 'Revenue Ads',
    prefix: 'Rp',
    value: '10 Bn',
    suffix: '+',
    icon: DollarSign,
    accentText: 'text-emerald-400',
  },
  {
    id: 'creator',
    label: 'Creator',
    value: '1500',
    suffix: '++',
    sublabel: {
      id: 'Nano & Mikro Creator',
      en: 'Nano & Micro Creators',
    },
    icon: UserCheck,
    accentText: 'text-amber-300',
  },
];

const RING_SEGMENTS = [
  { text: 'ADS SPENDING', startOffset: '12.79%' },
  { text: 'TOTAL IMPRESSION', startOffset: '40.82%' },
  { text: 'REVENUE ADS', startOffset: '68.25%' },
  { text: 'CREATOR', startOffset: '90.23%' },
];

const DOT_POSITIONS = [0, 0.2558, 0.5606, 0.8044].map((pct) => {
  const angle = Math.PI + pct * 2 * Math.PI;
  return {
    cx: Number((200 + 177 * Math.cos(angle)).toFixed(2)),
    cy: Number((200 + 177 * Math.sin(angle)).toFixed(2)),
  };
});

const AdsPerformance = () => {
  const { language } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const rawRingId = useId();
  const ringId = `perf-ring-${rawRingId.replace(/:/g, '')}`;

  return (
    <section
      aria-labelledby="ads-performance-heading"
      className="relative z-20 pt-16 sm:pt-24 pb-20 sm:pb-24 px-4 sm:px-6 bg-slate-50/70 bg-field-grid overflow-hidden"
    >
      {/* Top & bottom subtle gradient fades so grid blends smoothly into adjacent white sections */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent"
      />

      <div className="relative max-w-5xl mx-auto flex flex-col items-center">
        <div className="text-center mb-8 sm:mb-12">
          <h2
            id="ads-performance-heading"
            className="text-xs sm:text-sm font-black uppercase tracking-[0.28em] text-slate-500"
          >
            {language === 'en' ? 'Our Performance in 2025' : 'Performa Kami di 2025'}
          </h2>
        </div>

        {/* Centered Field-Day Rotating Ring containing all 4 KPIs inside the core circle */}
        <div className="orbit-group relative w-[340px] h-[340px] sm:w-[470px] sm:h-[470px] md:w-[530px] md:h-[530px] flex items-center justify-center shrink-0">
          {/* Subtle architectural outer hairline ring */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-slate-200/80 pointer-events-none"
          />

          {/* Rotating SVG Circular Typography Ring (absolutely positioned so it stays perfectly concentric) */}
          <svg
            viewBox="0 0 400 400"
            className="animate-orbit-slow absolute inset-0 w-full h-full pointer-events-none select-none"
            aria-hidden="true"
          >
            <defs>
              <path
                id={ringId}
                d="M 200,200 m -172,0 a 172,172 0 1,1 344,0 a 172,172 0 1,1 -344,0"
              />
            </defs>

            {DOT_POSITIONS.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r="4"
                fill="#eab308"
              />
            ))}

            {RING_SEGMENTS.map((segment) => (
              <text
                key={segment.text}
                fill="#0f172a"
                fontSize="14.5"
                fontWeight="800"
                letterSpacing="0.22em"
              >
                <textPath
                  href={`#${ringId}`}
                  startOffset={segment.startOffset}
                  textAnchor="middle"
                >
                  {segment.text}
                </textPath>
              </text>
            ))}
          </svg>

          {/* Solid Center Circular Disc housing all 4 2025 metrics inside the rotation */}
          <div className="relative z-10 w-[248px] h-[248px] sm:w-[342px] sm:h-[342px] md:w-[386px] md:h-[386px] rounded-full bg-slate-900 text-white shadow-[0_28px_65px_rgba(15,23,42,0.24)] border border-slate-800 flex items-center justify-center p-8 sm:p-12 md:p-14 overflow-hidden">
            {/* Subtle interior circular accent border */}
            <div
              aria-hidden="true"
              className="absolute inset-2.5 sm:inset-3.5 rounded-full border border-white/10 pointer-events-none"
            />

            {/* 2x2 Metrics Grid inside the solid circle */}
            <div className="relative z-10 w-full h-full grid grid-cols-2 grid-rows-2">
              {/* Hairline crosshairs dividing the 4 KPI quadrants */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-1/2 w-px bg-white/10 -translate-x-1/2"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 top-1/2 h-px bg-white/10 -translate-y-1/2"
              />

              {METRICS.map((metric) => {
                const Icon = metric.icon;
                const isHighlighted = hoveredId === metric.id;

                return (
                  <div
                    key={metric.id}
                    onMouseEnter={() => setHoveredId(metric.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className={`flex flex-col items-center justify-center text-center px-1 py-1.5 sm:px-2.5 sm:py-2.5 rounded-xl transition-colors duration-200 ${
                      isHighlighted ? 'bg-white/[0.06]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 mb-1 sm:mb-1.5">
                      <Icon
                        size={11}
                        className={`shrink-0 ${metric.accentText} sm:hidden`}
                      />
                      <Icon
                        size={14}
                        className={`shrink-0 ${metric.accentText} hidden sm:block`}
                      />
                      <span className="text-[7.5px] sm:text-[9.5px] md:text-[10.5px] font-extrabold uppercase tracking-[0.06em] sm:tracking-[0.12em] text-slate-300 leading-tight">
                        {metric.label}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-center gap-0.5 sm:gap-1 flex-wrap">
                      {metric.prefix && (
                        <span
                          className={`text-[9.5px] sm:text-xs md:text-sm font-bold ${metric.accentText}`}
                        >
                          {metric.prefix}
                        </span>
                      )}
                      <span className="text-[13px] sm:text-xl md:text-2xl font-black tracking-tight leading-none text-white tabular-nums">
                        {metric.value}
                      </span>
                      <span
                        className={`text-[11px] sm:text-base md:text-lg font-black leading-none ${metric.accentText}`}
                      >
                        {metric.suffix}
                      </span>
                    </div>

                    {metric.sublabel && (
                      <span className="mt-1 text-[7px] sm:text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.05em] text-slate-400 leading-tight">
                        {language === 'en' ? metric.sublabel.en : metric.sublabel.id}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdsPerformance;
