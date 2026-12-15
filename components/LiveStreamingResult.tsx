import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ResultBand {
  id: string;
  eyebrow: string;
  displayWord: string;
  captionId: string;
  captionEn: string;
}

const RESULT_BANDS: ResultBand[] = [
  {
    id: '1u_oPWzzaqFFF9DcRaAv-EBZQm-Q4V-a9',
    eyebrow: 'LIVE PERFORMANCE · 01',
    displayWord: 'SHOPEE',
    captionId: 'Bukti nyata peningkatan interaksi dan penonton secara real-time saat live berlangsung.',
    captionEn: 'Real-time proof of audience growth and live broadcast interaction.',
  },
  {
    id: '1QLA_Fr9B3QEjasggORmYA3pt7_XP9pr7',
    eyebrow: 'LIVE PERFORMANCE · 02',
    displayWord: 'SHOPEE',
    captionId: 'Jangkauan audiens organik yang konsisten mendorong traffic masuk ke toko selama siaran.',
    captionEn: 'Consistent organic audience reach driving live traffic into the store.',
  },
  {
    id: '1Cz81kxonHySbOdCqvVPInQ4gUifsCuiD',
    eyebrow: 'LIVE PERFORMANCE · 03',
    displayWord: 'TIKTOK',
    captionId: 'Optimalisasi penataan produk dan pacing host untuk mengonversi penonton menjadi pembeli.',
    captionEn: 'Product pinning and host pacing engineered to convert live viewers into buyers.',
  },
  {
    id: '1S6P3lWJNnjMO3K2OEG_s1_RscW5LuV_h',
    eyebrow: 'LIVE PERFORMANCE · 04',
    displayWord: 'TIKTOK',
    captionId: 'Laporan performa terukur pada setiap sesi live streaming untuk pertumbuhan brand jangka panjang.',
    captionEn: 'Measurable session performance built for sustainable long-term brand growth.',
  },
];

const LiveStreamingResult: React.FC = () => {
  const { language } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % RESULT_BANDS.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + RESULT_BANDS.length) % RESULT_BANDS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const handleBandClick = (idx: number) => {
    if (activeIdx !== idx) {
      setActiveIdx(idx);
      return;
    }
    setLightboxIdx(idx);
  };

  return (
    <section id="live-results" className="pt-20 sm:pt-24 pb-0 bg-slate-50 scroll-mt-20 overflow-hidden">
      {/* Editorial Top Bar matching preview-6b53c00017ad */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 pb-8 sm:pb-12">
        <h3 className="text-3xl sm:text-5xl md:text-6xl font-[950] uppercase tracking-tight text-slate-900 leading-[0.95]">
          Live Streaming Result
        </h3>
      </div>

      {/* Full-Width Stacked Expanding Bands */}
      <div className="w-full border-t border-slate-200">
        {RESULT_BANDS.map((band, idx) => {
          const isActive = activeIdx === idx;
          const imgUrl = `https://lh3.googleusercontent.com/d/${band.id}`;

          return (
            <div
              key={band.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => handleBandClick(idx)}
              role="button"
              tabIndex={0}
              onFocus={() => setActiveIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleBandClick(idx);
                }
              }}
              aria-expanded={isActive}
              aria-label={`${band.eyebrow} — ${band.displayWord}`}
              className={`group relative w-full overflow-hidden border-b border-white/15 cursor-pointer select-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow-400 ${
                isActive
                  ? 'h-[300px] xs:h-[340px] sm:h-[440px] lg:h-[520px]'
                  : 'h-[96px] sm:h-[128px] lg:h-[146px]'
              }`}
            >
              {/* Full-bleed Textured Background Image with Parallax Scale */}
              <img
                src={imgUrl}
                alt={`Live Result ${idx + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200';
                }}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? 'scale-100 blur-[10px] brightness-[0.42] saturate-125'
                    : 'scale-105 brightness-[0.52] grayscale-[30%] group-hover:brightness-[0.65]'
                }`}
              />

              {/* Directional Editorial Scrim */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-slate-950/75'
                    : 'bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/65'
                }`}
              />

              {/* Band Content Container */}
              <div className="relative z-10 max-w-[1600px] mx-auto h-full px-4 sm:px-8 lg:px-14 py-4 sm:py-7 flex flex-col justify-between">
                {/* Top-Left Micro Eyebrow */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-yellow-400">
                    {band.eyebrow}
                  </span>
                  {isActive && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-yellow-500 text-white hover:text-slate-950 backdrop-blur-md border border-white/25 text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors">
                      <ZoomIn size={13} />
                      <span>{language === 'en' ? 'Zoom Result' : 'Perbesar'}</span>
                    </span>
                  )}
                </div>

                {/* Expanded Centered Dashboard Screenshot Showcase (un-cropped 16:9 inside the active band) */}
                <div
                  className={`my-auto flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'opacity-100 scale-100 translate-y-0'
                      : 'opacity-0 scale-95 translate-y-4 pointer-events-none h-0 overflow-hidden'
                  }`}
                >
                  <div className="w-full max-w-[260px] xs:max-w-[320px] sm:max-w-[480px] lg:max-w-[600px] aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-white/20">
                    <img
                      src={imgUrl}
                      alt={`Live Streaming Result ${idx + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Bottom Row: Giant Left Wordmark + Right Caption */}
                <div className="flex items-end justify-between gap-6">
                  <span
                    className={`font-[950] uppercase tracking-[-0.04em] leading-[0.82] text-white transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'text-4xl xs:text-5xl sm:text-7xl lg:text-[88px] translate-y-0 opacity-100'
                        : 'text-3xl sm:text-5xl lg:text-6xl translate-y-1 opacity-85'
                    }`}
                  >
                    {band.displayWord}
                  </span>

                  <p
                    className={`hidden sm:block max-w-xs text-right text-xs lg:text-sm text-slate-200 font-medium leading-relaxed transition-all duration-500 ${
                      isActive ? 'opacity-95 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    {language === 'en' ? band.captionEn : band.captionId}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal for Fullscreen Result Inspection */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={RESULT_BANDS[lightboxIdx].eyebrow}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-6 right-6 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all cursor-pointer z-50"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + RESULT_BANDS.length) % RESULT_BANDS.length);
            }}
            className="absolute left-4 sm:left-8 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-3 sm:p-4 rounded-full transition-all cursor-pointer z-30"
            aria-label="Previous result"
          >
            <ChevronLeft size={26} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % RESULT_BANDS.length);
            }}
            className="absolute right-4 sm:right-8 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-3 sm:p-4 rounded-full transition-all cursor-pointer z-30"
            aria-label="Next result"
          >
            <ChevronRight size={26} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center justify-center"
          >
            <img
              src={`https://lh3.googleusercontent.com/d/${RESULT_BANDS[lightboxIdx].id}`}
              alt={`Live Streaming Result ${lightboxIdx + 1}`}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200';
              }}
              className="max-w-full max-h-[82vh] object-contain rounded-xl shadow-2xl border border-white/15"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default LiveStreamingResult;
