import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export interface DesignItem {
  id: string;
  src?: string;
  title: string;
}

export const SOCIAL_MEDIA_DESIGNS: DesignItem[] = [
  { id: '1xbG1jAVnnxTDcfiN8PnP2-ZzaWh_aIC9', title: 'Creative Banner 1' },
  { id: '1Fpdq4AIXKVbMm1x2rh5Hv7invp0F6Wqc', title: 'Creative Banner 2' },
  { id: '1D58iPSy3bd3d13UmdEnBhCw_MMBxG50j', title: 'Creative Banner 3' },
  { id: '1jdzDB3JHIiu4K-A-Q2z_4CzriSsCKDIF', title: 'Creative Banner 4' },
  { id: '1WjNcax18d7rkA8QazDyAy1dyP-v-KmVO', title: 'Creative Banner 5' },
  { id: '1hvvxoAOg55EbvKJFWGBGDenoSAC7YSxP', title: 'Creative Banner 6' },
  { id: '1BZtGQBpNnpj_-7kmJeyXpVwCbpuxNRr7', title: 'Creative Banner 7' },
  { id: '1xnaqtCrfAxXH-DTT97HAhd1oXug76w0G', title: 'Creative Banner 8' },
  { id: '17oGHgNbkin_kISgQwmIROcGudIym532m', title: 'Creative Banner 9' },
  { id: 'social-design-bakso-kanes', src: '/assets/aistudio/C_87a4785d.png', title: 'Creative Banner 10' },
  { id: 'social-design-tok-alis', src: '/assets/aistudio/024_a8f995c3.png', title: 'Creative Banner 11' },
  { id: 'social-design-yahboleh-arsy', src: '/assets/aistudio/Arsy__Full__ae670ab7.png', title: 'Creative Banner 12' },
];

export const getDesignImageUrl = (item: DesignItem) =>
  item.src ?? `https://lh3.googleusercontent.com/d/${item.id}`;

const GraphicDesignPortfolio: React.FC = () => {
  const { language } = useLanguage();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const graphicDesigns = SOCIAL_MEDIA_DESIGNS;
  const marqueeDesigns = [...graphicDesigns, ...graphicDesigns];

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (selectedIdx === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % graphicDesigns.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? 0 : (prev - 1 + graphicDesigns.length) % graphicDesigns.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx, graphicDesigns.length]);

  const openLightbox = (origIndex: number) => {
    setSelectedIdx(origIndex);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % graphicDesigns.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + graphicDesigns.length) % graphicDesigns.length);
    }
  };

  return (
    <section
      id="graphic-design"
      className="relative pt-16 sm:pt-20 pb-20 sm:pb-24 bg-[#111216] text-white border-t border-white/10 scroll-mt-20 overflow-hidden"
    >
      {/* Top Minimal Editorial Title */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 relative z-20 mb-8 sm:mb-12 flex items-center justify-between">
        <h3 className="text-2xl sm:text-4xl md:text-5xl font-[900] text-white tracking-tight leading-none">
          Social Media Design
        </h3>
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400 tabular-nums">
          01 — {String(graphicDesigns.length).padStart(2, '0')}
        </span>
      </div>

      {/* Stage Wrapper with Giant Backdrop Wordmark Behind the Flush Carousel Strip */}
      <div className="relative pt-10 sm:pt-16 lg:pt-20">
        {/* Giant Background Display Wordmark (partially tucked behind top edge of cards) */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-0 flex justify-center overflow-hidden z-0"
        >
          <span className="text-[17vw] sm:text-[15.5vw] font-[950] uppercase tracking-[-0.04em] leading-[0.82] whitespace-nowrap bg-gradient-to-b from-white/25 via-white/10 to-transparent bg-clip-text text-transparent">
            VISUALS
          </span>
        </div>

        {/* Continuous Horizontal Editorial Runway Strip (pauses smoothly on hover/focus) */}
        <div className="design-marquee relative z-10 w-full overflow-hidden">
          <div className="animate-design-marquee flex w-max">
            {marqueeDesigns.map((design, idx) => {
              const origIndex = idx % graphicDesigns.length;
              const numLabel = String(origIndex + 1).padStart(2, '0');

              return (
                <div
                  key={`${design.id}-${idx}`}
                  onClick={() => openLightbox(origIndex)}
                  className="group flex-shrink-0 w-[68vw] xs:w-[52vw] sm:w-[34vw] lg:w-[25vw] border-r border-white/10 cursor-pointer select-none"
                >
                  {/* Flush High-Contrast Design Frame */}
                  <div className="relative aspect-square bg-neutral-900 overflow-hidden">
                    <img
                      src={getDesignImageUrl(design)}
                      alt={design.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (!design.src) {
                          e.currentTarget.src = `https://drive.google.com/uc?export=view&id=${design.id}`;
                        }
                      }}
                    />

                    {/* Subtle Hover Zoom Indicator */}
                    <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="p-3 bg-yellow-500 rounded-full text-slate-950 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300 shadow-xl">
                        <ZoomIn size={20} />
                      </div>
                    </div>
                  </div>

                  {/* Minimal Caption + Crisp White Action Pill Below Frame */}
                  <div className="px-4 sm:px-5 pt-3.5 pb-4 bg-[#111216]">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
                      <span className="text-white/90 truncate">{design.title}</span>
                      <span className="text-slate-400 tabular-nums shrink-0">{numLabel}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLightbox(origIndex);
                      }}
                      className="px-4 py-1.5 rounded-full bg-white text-slate-950 hover:bg-yellow-400 text-[11px] font-extrabold tracking-wide transition-colors duration-200 cursor-pointer"
                    >
                      {language === 'en' ? 'View Design' : 'Lihat Desain'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedIdx !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 bg-black/95 z-[100] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-all duration-300"
          role="dialog"
          aria-modal="true"
          aria-label={graphicDesigns[selectedIdx].title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all cursor-pointer z-50"
            aria-label="Close"
          >
            <X size={24} />
          </button>

          {/* Nav buttons inside Lightbox */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all cursor-pointer z-30"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="absolute right-4 sm:right-8 text-white hover:text-yellow-400 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all cursor-pointer z-30"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>

          {/* Image & details Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[80vh] flex flex-col items-center justify-center relative select-none"
          >
            <img
              src={getDesignImageUrl(graphicDesigns[selectedIdx])}
              alt={graphicDesigns[selectedIdx].title}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl transition-all duration-300 border border-white/10"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const current = graphicDesigns[selectedIdx];
                if (!current.src) {
                  e.currentTarget.src = `https://drive.google.com/uc?export=view&id=${current.id}`;
                }
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default GraphicDesignPortfolio;
