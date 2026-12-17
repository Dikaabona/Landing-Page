import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ShortVideoItem {
  id: string;
  src?: string;
  labelId: string;
  labelEn: string;
}

// Daftar Short Videos (video terbaru + koleksi Google Drive)
const VIDEOS: ShortVideoItem[] = [
  { id: 'palmeo-new-packaging', src: '/assets/aistudio/3._New_Packaging__86aeb3ba.MOV', labelId: 'Reel #01 · Palmeo Packaging', labelEn: 'Reel #01 · Palmeo Packaging' },
  { id: 'cwj-lookbook', src: '/assets/aistudio/1_c76c6c6b.MOV', labelId: 'Reel #02 · CWJ Lookbook', labelEn: 'Reel #02 · CWJ Lookbook' },
  { id: 'palmeo-entertain', src: '/assets/aistudio/1._Entertaint__2bf90bd0.MOV', labelId: 'Reel #03 · Palmeo Storytelling', labelEn: 'Reel #03 · Palmeo Storytelling' },
  { id: '1JPDsuq_p-gXIleBrpMZRuMtMh3IW69Sa', labelId: 'Reel #04 · Product Hook', labelEn: 'Reel #04 · Product Hook' },
  { id: '1D9cf2GpOUSnBOYHDKyzKUtAUP-Dpfv5J', labelId: 'Reel #05 · Creative Story', labelEn: 'Reel #05 · Creative Story' },
  { id: '1k3nKvJYONidCJMBSHe7RTh4x6wTNQgp6', labelId: 'Reel #06 · Brand Showcase', labelEn: 'Reel #06 · Brand Showcase' },
  { id: '1zTCh97o7gPxNvUOWDyBrDbqtZZ5Uu7aL', labelId: 'Reel #07 · Viral Concept', labelEn: 'Reel #07 · Viral Concept' },
  { id: '1DlmMqCh_dDEMAmoPehuEf7Q8Om3N8-1z', labelId: 'Reel #08 · Studio Cut', labelEn: 'Reel #08 · Studio Cut' },
  { id: '1qhlOmr2CCy4CbrKLyOHmc4iYVZrvLIRp', labelId: 'Reel #09 · Lifestyle Ads', labelEn: 'Reel #09 · Lifestyle Ads' },
  { id: '1RQ0ViiCyO-DDPMnyHvAn1TvEfKjB7b7L', labelId: 'Reel #10 · Campaign Cut', labelEn: 'Reel #10 · Campaign Cut' },
  { id: '1t56pAMIrIzydhFz0ERepaf0Yi0WvCex5', labelId: 'Reel #11 · Creator Edit', labelEn: 'Reel #11 · Creator Edit' },
  { id: '1Jmk_UxEj1z_iEOvVWbA3FkiQGbdWIHBz', labelId: 'Reel #12 · Visual Motion', labelEn: 'Reel #12 · Visual Motion' },
  { id: '1ikqbT6wblkdJjK19sTab77sgv2Huv_3G', labelId: 'Reel #13 · Conversion Ad', labelEn: 'Reel #13 · Conversion Ad' },
];

const ShortVideos: React.FC = () => {
  const { language } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(1);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState<number | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollBounds = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollBounds();
    el.addEventListener('scroll', updateScrollBounds, { passive: true });
    window.addEventListener('resize', updateScrollBounds);
    return () => {
      el.removeEventListener('scroll', updateScrollBounds);
      window.removeEventListener('resize', updateScrollBounds);
    };
  }, []);

  // Recompute scroll bounds smoothly after a panel finishes resizing
  useEffect(() => {
    const timer = window.setTimeout(updateScrollBounds, 350);
    return () => window.clearTimeout(timer);
  }, [activeIdx]);

  // Close or navigate lightbox via keyboard
  useEffect(() => {
    if (selectedVideoIdx === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVideoIdx(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedVideoIdx((prev) => (prev === null ? 0 : (prev + 1) % VIDEOS.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedVideoIdx((prev) =>
          prev === null ? 0 : (prev - 1 + VIDEOS.length) % VIDEOS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedVideoIdx]);

  const handleSlide = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handlePanelClick = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (activeIdx !== idx) {
      setActiveIdx(idx);
      e.currentTarget.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
      return;
    }
    setSelectedVideoIdx(idx);
  };

  const handleThumbError = (id: string) => {
    setFailedThumbs((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const selectedVideo = selectedVideoIdx !== null ? VIDEOS[selectedVideoIdx] : null;

  return (
    <section
      id="short-videos"
      className="py-16 sm:py-24 bg-slate-950 text-white scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14">
        {/* Clean Header Row: Short Videos title + slide navigation controls */}
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <h3 className="text-3xl sm:text-5xl md:text-6xl font-[900] text-white leading-[1.06] tracking-tight">
            Short Videos
          </h3>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSlide('left')}
              disabled={!canScrollLeft}
              aria-label="Previous videos"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-yellow-500 text-white hover:text-slate-950 border border-white/15 flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => handleSlide('right')}
              disabled={!canScrollRight}
              aria-label="Next videos"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-yellow-500 text-white hover:text-slate-950 border border-white/15 flex items-center justify-center transition-all duration-200 disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-white disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Slideable Expanding Horizontal Accordion Strip (all 10 videos) */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-1.5 sm:gap-2.5 h-[360px] xs:h-[400px] sm:h-[490px] lg:h-[560px] w-full overflow-x-auto scrollbar-hide snap-x snap-proximity select-none"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
            role="list"
            aria-label="Short Videos Slideable Accordion Gallery"
          >
            {VIDEOS.map((video, idx) => {
              const isActive = activeIdx === idx;
              const clipNumber = String(idx + 1).padStart(2, '0');
              const label = language === 'en' ? video.labelEn : video.labelId;
              const useIframePreview = failedThumbs[video.id];

              return (
                <button
                  key={video.id}
                  type="button"
                  role="listitem"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onFocus={() => setActiveIdx(idx)}
                  onClick={(e) => handlePanelClick(idx, e)}
                  aria-expanded={isActive}
                  aria-label={`${label} — ${language === 'en' ? 'Play video' : 'Putar video'}`}
                  className={`group relative shrink-0 snap-start h-full rounded-xl sm:rounded-2xl overflow-hidden text-left cursor-pointer border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                    isActive
                      ? 'w-[220px] xs:w-[250px] sm:w-[410px] lg:w-[530px] xl:w-[620px] border-white/25 bg-slate-900 shadow-[0_24px_60px_rgba(0,0,0,0.55)]'
                      : 'w-[54px] xs:w-[62px] sm:w-[92px] lg:w-[132px] xl:w-[154px] border-white/10 bg-slate-900/90 hover:border-white/25'
                  }`}
                >
                  {/* Visual Media Layer (Local video file, Drive thumbnail, or iframe fallback) */}
                  {video.src ? (
                    <video
                      src={`${video.src}#t=0.1`}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      ref={(el) => {
                        if (!el) return;
                        if (isActive && selectedVideoIdx === null) {
                          el.play().catch(() => {});
                        } else {
                          el.pause();
                        }
                      }}
                      className={`pointer-events-none absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'scale-100 grayscale-0 brightness-95'
                          : 'scale-110 grayscale brightness-[0.45] contrast-125 group-hover:brightness-[0.65]'
                      }`}
                    />
                  ) : !useIframePreview ? (
                    <img
                      src={`https://drive.google.com/thumbnail?id=${video.id}&sz=w900`}
                      alt={label}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => handleThumbError(video.id)}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'scale-100 grayscale-0 brightness-95'
                          : 'scale-110 grayscale brightness-[0.45] contrast-125 group-hover:brightness-[0.65]'
                      }`}
                    />
                  ) : (
                    <iframe
                      src={`https://drive.google.com/file/d/${video.id}/preview`}
                      title={label}
                      loading="lazy"
                      allow="encrypted-media"
                      className={`pointer-events-none absolute inset-0 w-full h-full border-0 transition-all duration-700 ${
                        isActive
                          ? 'opacity-90 grayscale-0'
                          : 'opacity-45 grayscale group-hover:opacity-65'
                      }`}
                    />
                  )}

                  {/* Atmospheric Contrast Gradient */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? 'bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-slate-950/30 opacity-100'
                        : 'bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/50 opacity-100'
                    }`}
                  />

                  {/* Overlay Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-2.5 sm:p-5">
                    {/* Top Row: clip number + Play pill on active panel */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] sm:text-xs font-extrabold tabular-nums tracking-[0.16em] transition-opacity duration-300 ${
                          isActive ? 'text-yellow-400 opacity-100' : 'text-white/55 opacity-100'
                        }`}
                      >
                        {clipNumber}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500 text-slate-950 text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-lg transition-all duration-300 ${
                          isActive
                            ? 'opacity-100 translate-y-0 scale-100'
                            : 'opacity-0 -translate-y-2 scale-90 pointer-events-none'
                        }`}
                      >
                        <Play size={12} fill="currentColor" />
                        <span className="hidden sm:inline">
                          {language === 'en' ? 'Play' : 'Putar'}
                        </span>
                      </span>
                    </div>

                    {/* Center Play Button (visible when expanded) */}
                    <div
                      className={`self-center transition-all duration-500 ${
                        isActive
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-75 pointer-events-none'
                      }`}
                    >
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/15 hover:bg-yellow-500 text-white hover:text-slate-950 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl transition-colors duration-200">
                        <Play fill="currentColor" className="w-5 h-5 sm:w-7 sm:h-7 translate-x-0.5" />
                      </div>
                    </div>

                    {/* Bottom Vertical-Bar Label */}
                    <div className="min-w-0">
                      {isActive ? (
                        <div className="flex items-center gap-2 text-white">
                          <span className="w-0.5 h-3.5 sm:h-4 bg-yellow-400 shrink-0 rounded-full" />
                          <span className="text-[11px] sm:text-sm font-bold tracking-wide truncate">
                            {label}
                          </span>
                        </div>
                      ) : (
                        <div className="hidden sm:flex items-center justify-center">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                            {clipNumber}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered Video Player Lightbox Modal */}
      {selectedVideo && selectedVideoIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedVideoIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={language === 'en' ? selectedVideo.labelEn : selectedVideo.labelId}
        >
          {/* Close button top-right */}
          <button
            type="button"
            onClick={() => setSelectedVideoIdx(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[60] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 cursor-pointer"
            aria-label="Close video player"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          <div
            className="flex items-center justify-center gap-3 sm:gap-6 w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setSelectedVideoIdx((selectedVideoIdx - 1 + VIDEOS.length) % VIDEOS.length)
              }
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Previous video"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[9/16] bg-slate-950 rounded-2xl sm:rounded-3xl shadow-2xl border border-white/15 overflow-hidden">
              {selectedVideo.src ? (
                <video
                  key={selectedVideo.id}
                  src={selectedVideo.src}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover bg-black"
                />
              ) : (
                <iframe
                  key={selectedVideo.id}
                  src={`https://drive.google.com/file/d/${selectedVideo.id}/preview?autoplay=1`}
                  className="absolute inset-0 w-full h-full border-0"
                  allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  title={language === 'en' ? selectedVideo.labelEn : selectedVideo.labelId}
                />
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedVideoIdx((selectedVideoIdx + 1) % VIDEOS.length)}
              className="hidden sm:flex w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Next video"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ShortVideos;
