import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, X, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export interface SetupCardData {
  id: string;
  src?: string;
  tagId: string;
  tagEn: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
  highlightsId: string[];
  highlightsEn: string[];
  // Tailwind positioning & rotation classes for tablet & desktop scattered stage
  stagePosClass: string;
  floatDelay: string;
}

export const setupItems: SetupCardData[] = [
  {
    id: '1Mj1ijREs3PV8aUNuzKzFYjIfa9B_q6wh',
    tagId: 'Studio Fashion',
    tagEn: 'Fashion Studio',
    titleId: 'Setup Live #1 — Apparel & Blazer',
    titleEn: 'Live Setup #1 — Apparel & Blazer',
    descId: 'Tata cahaya merata dengan tone warna akurat untuk menampilkan detail bahan dan potongan pakaian secara natural saat live.',
    descEn: 'Balanced studio lighting with true-to-life color rendering to highlight fabric textures and garment silhouettes.',
    highlightsId: ['Host fashion komunikatif', 'Operator live & pinning produk', 'Lighting softbox dual-key'],
    highlightsEn: ['Communicative fashion host', 'Live operator & product pinning', 'Dual-key softbox lighting'],
    stagePosClass: 'top-[4%] left-[2.5%] lg:left-[3%] -rotate-[10deg]',
    floatDelay: '0s',
  },
  {
    id: '1YrjB2O0Y3yAXh9kXIF7wioptSZvdTEq9',
    tagId: 'Modest Wear',
    tagEn: 'Modest Wear',
    titleId: 'Setup Live #2 — Hijab & Muslimah',
    titleEn: 'Live Setup #2 — Hijab & Modest',
    descId: 'Latar studio hangat dan rapi yang dirancang khusus untuk sesi try-on hijab, gamis, maupun aksesori harian.',
    descEn: 'Warm, clean studio backdrop tailored for hijab try-on sessions, modest apparel, and daily accessories.',
    highlightsId: ['Host spesialis modest fashion', 'Angle kamera close-up & full', 'Audio jernih bebas noise'],
    highlightsEn: ['Modest-wear specialist host', 'Close-up & full-body framing', 'Crisp noise-free audio'],
    stagePosClass: 'top-[40%] left-[1.5%] lg:left-[2.5%] rotate-[7deg]',
    floatDelay: '0.4s',
  },
  {
    id: '1iR1-BtcsL4M_CtomlsPxFp5rGqk4Q921',
    tagId: 'Brand Showcase',
    tagEn: 'Brand Showcase',
    titleId: 'Setup Live #3 — Multi-SKU Display',
    titleEn: 'Live Setup #3 — Multi-SKU Display',
    descId: 'Rak display terstruktur agar host dapat berpindah antar variasi produk dengan cepat selama sesi flash sale.',
    descEn: 'Organized display shelving so hosts can switch effortlessly across product variants during flash sales.',
    highlightsId: ['Display rak produk tertata', 'Transisi antar SKU cepat', 'Monitoring chat interaktif'],
    highlightsEn: ['Structured product shelving', 'Fast SKU-to-SKU transitions', 'Interactive chat monitoring'],
    stagePosClass: 'bottom-[4%] left-[3.5%] lg:left-[5%] -rotate-[8deg]',
    floatDelay: '0.8s',
  },
  {
    id: '10Jboa7CN-hz3OeRCDAEFD1nipI7CCXEb',
    tagId: 'Studio Utama',
    tagEn: 'Main Studio',
    titleId: 'Setup Live #4 — Full Studio Production',
    titleEn: 'Live Setup #4 — Full Studio Production',
    descId: 'Paket studio lengkap dengan backdrop tematik brand, kamera resolusi tinggi, dan manajemen keranjang kuning.',
    descEn: 'Complete studio package with branded backdrop styling, high-resolution camera feed, and cart management.',
    highlightsId: ['Full setup kamera & audio', 'Penataan backdrop tematik', 'Laporan performa pasca-live'],
    highlightsEn: ['Full camera & audio rig', 'Custom thematic backdrop', 'Post-live performance recap'],
    stagePosClass: 'bottom-[3%] left-[24%] lg:left-[26%] rotate-[4deg]',
    floatDelay: '1.2s',
  },
  {
    id: '1Ccnm0AOCu1s-4FfhmReuhY8nJXwLiGrU',
    tagId: 'Beauty & Care',
    tagEn: 'Beauty & Care',
    titleId: 'Setup Live #5 — Skincare & Beauty',
    titleEn: 'Live Setup #5 — Skincare & Beauty',
    descId: 'Pencahayaan beauty-grade yang menonjolkan tekstur produk, swatch warna, dan demonstrasi pemakaian langsung.',
    descEn: 'Beauty-grade illumination designed to showcase product textures, color swatches, and live application demos.',
    highlightsId: ['Ring & key light presisi', 'Meja demo produk bersih', 'Script selling edukatif'],
    highlightsEn: ['Precision beauty lighting', 'Clean demo tabletop', 'Educational selling script'],
    stagePosClass: 'bottom-[3%] right-[24%] lg:right-[26%] -rotate-[4deg]',
    floatDelay: '0.6s',
  },
  {
    id: '1dxwqLcE2ztCvBGo1hEZxauws2OmRnzuz',
    tagId: 'High Engagement',
    tagEn: 'High Engagement',
    titleId: 'Setup Live #6 — Lifestyle & Daily',
    titleEn: 'Live Setup #6 — Lifestyle & Daily',
    descId: 'Suasana studio kasual yang akrab dan responsif untuk menjaga durasi tonton serta mendorong checkout spontan.',
    descEn: 'Approachable, high-energy studio atmosphere built to sustain watch time and drive spontaneous checkouts.',
    highlightsId: ['Host energik & interaktif', 'Pacing promo terjadwal', 'Dukungan operator real-time'],
    highlightsEn: ['Energetic interactive host', 'Scheduled promo pacing', 'Real-time operator support'],
    stagePosClass: 'top-[40%] right-[1.5%] lg:right-[2.5%] -rotate-[7deg]',
    floatDelay: '1.0s',
  },
  {
    id: '1RyHKNbqVy2b0wY6C9mt_dv7U5s9OM3fI',
    tagId: 'Campaign Khusus',
    tagEn: 'Special Campaign',
    titleId: 'Setup Live #7 — Payday & Mega Sale',
    titleEn: 'Live Setup #7 — Payday & Mega Sale',
    descId: 'Konfigurasi khusus untuk momen kampanye besar seperti tanggal kembar dan payday dengan kesiapan maraton live.',
    descEn: 'Dedicated configuration for double-date and payday mega campaigns built for extended marathon sessions.',
    highlightsId: ['Siap sesi maraton panjang', 'Koordinasi voucher & diskon', 'All-in tanpa biaya tambahan'],
    highlightsEn: ['Marathon-ready studio rig', 'Voucher & discount coordination', 'All-in with zero hidden fees'],
    stagePosClass: 'top-[4%] right-[2.5%] lg:right-[3%] rotate-[10deg]',
    floatDelay: '0.2s',
  },
  {
    id: 'setup-sport-gear',
    src: '/assets/aistudio/Screenshot_2026-12-16_at_05.46.31_b977e2d5.png',
    tagId: 'Sport & Gear',
    tagEn: 'Sport & Gear',
    titleId: 'Setup Live #8 — Perlengkapan Olahraga',
    titleEn: 'Live Setup #8 — Sports & Equipment',
    descId: 'Display grid gantung dan rak perlengkapan olahraga yang tertata rapi dengan overlay banner kampanye 12.12 serta showcase SKU aktif.',
    descEn: 'Organized hanging grid and sports gear display paired with 12.12 campaign overlays and active product showcase cards.',
    highlightsId: ['Rak display raket & aksesoris', 'Overlay Flash Sale & Best Seller', 'Audio clip-on wireless jernih'],
    highlightsEn: ['Hanging racket & gear grid display', 'Flash Sale & Best Seller overlays', 'Crisp wireless clip-on audio'],
    stagePosClass: 'top-[3%] left-[21%] lg:left-[22.5%] rotate-[5deg]',
    floatDelay: '0.5s',
  },
  {
    id: 'setup-activewear-studio',
    src: '/assets/aistudio/Screenshot_2026-12-16_at_05.47.22_fcb96dea.png',
    tagId: 'Activewear Studio',
    tagEn: 'Activewear Studio',
    titleId: 'Setup Live #9 — Sportwear & Athleisure',
    titleEn: 'Live Setup #9 — Sportwear & Athleisure',
    descId: 'Setup virtual gym modern dengan demonstrasi detail bahan fleksibel, quick dry, serta kartu produk interaktif.',
    descEn: 'Modern virtual gym backdrop highlighting fabric stretch and quick-dry specs alongside an interactive product card.',
    highlightsId: ['Virtual background gym realistis', 'Highlight fitur produk di layar', 'Pencahayaan merata warna natural'],
    highlightsEn: ['Realistic gym virtual backdrop', 'On-screen fabric feature callouts', 'Even true-color studio lighting'],
    stagePosClass: 'top-[3%] right-[21%] lg:right-[22.5%] -rotate-[5deg]',
    floatDelay: '0.9s',
  },
  {
    id: 'setup-fashion-blouse',
    src: '/assets/aistudio/Screenshot_2026-12-16_at_05.48.17_1e63cd91.png',
    tagId: 'Fashion Showcase',
    tagEn: 'Fashion Showcase',
    titleId: 'Setup Live #10 — Blouse & Daily Outfit',
    titleEn: 'Live Setup #10 — Blouse & Daily Outfit',
    descId: 'Penataan gantungan koleksi busana dan manekin yang estetik dilengkapi info spesifikasi bahan dan badge promo real-time.',
    descEn: 'Curated garment rack and mannequin styling paired with fabric spec callouts and real-time promo badges.',
    highlightsId: ['Gantungan & manekin estetik', 'Panel keunggulan bahan di layar', 'Badge Flash Sale & Gratis Ongkir'],
    highlightsEn: ['Curated garment rack & mannequin', 'On-screen material spec panel', 'Flash Sale & Free Shipping badges'],
    stagePosClass: 'bottom-[4%] right-[3.5%] lg:right-[5%] rotate-[8deg]',
    floatDelay: '1.1s',
  },
];

const getSetupImageUrl = (item: SetupCardData) =>
  item.src ?? `https://lh3.googleusercontent.com/d/${item.id}`;

const LivestreamSetup: React.FC = () => {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const waUrl = 'https://wa.me/628111743005';

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
      const firstItem = scrollRef.current.firstElementChild as HTMLElement;
      if (firstItem) {
        const itemWidth = firstItem.offsetWidth;
        const index = Math.round(scrollLeft / itemWidth);
        setActiveIndex(index);
      }

      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      handleScroll();
      window.addEventListener('resize', handleScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Keyboard navigation & Escape close for desktop/tablet 3D preview overlay
  useEffect(() => {
    if (selectedIdx === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIdx(null);
        setIsFlipped(false);
      } else if (e.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % setupItems.length));
        setIsFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? 0 : (prev - 1 + setupItems.length) % setupItems.length
        );
        setIsFlipped(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const firstItem = scrollRef.current.firstElementChild as HTMLElement;
      if (firstItem) {
        const itemWidth = firstItem.offsetWidth;
        scrollRef.current.scrollTo({
          left: index * itemWidth,
          behavior: 'smooth',
        });
      }
    }
  };

  const openCardPreview = (idx: number) => {
    setSelectedIdx(idx);
    setIsFlipped(false);
  };

  const closeCardPreview = () => {
    setSelectedIdx(null);
    setIsFlipped(false);
  };

  const handleCycleCard = (direction: 'prev' | 'next', e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    setIsFlipped(false);
    setSelectedIdx((prev) => {
      if (prev === null) return 0;
      return direction === 'next'
        ? (prev + 1) % setupItems.length
        : (prev - 1 + setupItems.length) % setupItems.length;
    });
  };

  const selectedItem = selectedIdx !== null ? setupItems[selectedIdx] : null;

  return (
    <section id="setup" className="py-16 md:py-24 bg-white scroll-mt-20 overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-14 relative animate-fade-in">
        {/* ================= MOBILE LAYOUT (< 768px): Original Swipe Slider ================= */}
        <div className="md:hidden">
          <div className="text-center mb-10">
            <h3 className="text-[24px] font-[900] text-slate-900 leading-tight mb-4">
              Our Livestream Setup
            </h3>
            <p className="text-sm text-slate-500 max-w-4xl mx-auto leading-relaxed px-4 font-medium">
              {language === 'en'
                ? 'Professional live streaming setup with experienced and communicative hosts. All prices include hosts, operators, and full setup with no hidden fees.'
                : 'Perangkat live streaming profesional dengan host berpengalaman dan komunikatif. Semua harga sudah termasuk host, operator, dan full setup tanpa biaya tambahan'}
            </p>
          </div>

          <div className="relative group/arrows">
            <button
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 p-3 rounded-full bg-white border border-slate-100 shadow-lg text-slate-600 hover:text-slate-900 active:scale-95 disabled:opacity-0 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              aria-label="Previous setups"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 p-3 rounded-full bg-white border border-slate-100 shadow-lg text-slate-600 hover:text-slate-900 active:scale-95 disabled:opacity-0 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              aria-label="Next setups"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-0 py-4"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                scrollSnapType: 'x mandatory',
              }}
            >
              {setupItems.map((item, idx) => (
                <div key={item.id} className="flex-shrink-0 w-[78vw] sm:w-[45vw] snap-start px-2">
                  <div className="relative aspect-[9/16] overflow-hidden bg-slate-50 shadow-lg rounded-[24px] border border-slate-100 group">
                    <img
                      src={getSetupImageUrl(item)}
                      alt={`Livestream Preview ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.src =
                          'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center space-x-3 mt-8">
              {setupItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollTo(idx)}
                  className={`h-2 transition-all duration-300 rounded-full ${
                    activeIndex === idx ? 'w-10 bg-yellow-500' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ================= TABLET & DESKTOP LAYOUT (>= 768px): Animated Floating Showcase ================= */}
        <div className="hidden md:block">
          <div className="relative max-w-[1440px] mx-auto min-h-[780px] lg:min-h-[880px] xl:min-h-[940px] rounded-[40px] bg-gradient-to-br from-amber-50/80 via-yellow-50/50 to-white border border-yellow-200/70 shadow-[0_30px_80px_-24px_rgba(234,179,8,0.18)] overflow-hidden">
            {/* Soft warm ambient highlights inside stage */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-yellow-300/20 blur-[120px] rounded-full"></div>
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-200/25 blur-[90px] rounded-full"></div>
              <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-yellow-200/25 blur-[90px] rounded-full"></div>
            </div>

            {/* Background stage content (blurs smoothly when a card is inspected) */}
            <div
              className={`relative w-full h-full min-h-[780px] lg:min-h-[880px] xl:min-h-[940px] transition-all duration-500 ${
                selectedIdx !== null ? 'blur-md scale-[0.98] opacity-55 pointer-events-none' : ''
              }`}
            >
              {/* Centered Headline & Description */}
              <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center w-full max-w-[330px] lg:max-w-[440px] xl:max-w-[500px] px-4">
                <h3 className="text-4xl lg:text-5xl xl:text-6xl font-[900] text-slate-900 leading-[1.08] tracking-tight mb-4">
                  Our Livestream Setup
                </h3>
                <p className="text-sm lg:text-base xl:text-lg text-slate-600 leading-relaxed font-medium">
                  {language === 'en'
                    ? 'Professional live streaming setup with experienced and communicative hosts. All prices include hosts, operators, and full setup with no hidden fees.'
                    : 'Perangkat live streaming profesional dengan host berpengalaman dan komunikatif. Semua harga sudah termasuk host, operator, dan full setup tanpa biaya tambahan'}
                </p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-yellow-700">
                  <Sparkles size={14} className="text-yellow-500" />
                  {language === 'en'
                    ? 'Click any card to inspect setup'
                    : 'Klik kartu untuk lihat detail setup'}
                </p>
              </div>

              {/* 10 Scattered Floating Livestream Setup Cards */}
              {setupItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCardPreview(idx)}
                  aria-label={language === 'en' ? item.titleEn : item.titleId}
                  style={{ animationDelay: item.floatDelay }}
                  className={`group absolute ${item.stagePosClass} z-20 w-[104px] lg:w-[138px] xl:w-[158px] text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400 rounded-[22px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 hover:rotate-0 hover:z-30`}
                >
                  <div
                    className="animate-float group-hover:[animation-play-state:paused] bg-white p-1.5 rounded-[22px] shadow-[0_18px_38px_-12px_rgba(15,23,42,0.22)] group-hover:shadow-[0_28px_55px_-12px_rgba(15,23,42,0.34)] border border-white/90 transition-shadow duration-300"
                    style={{ animationDelay: item.floatDelay, animationDuration: `${4.2 + (idx % 3) * 0.6}s` }}
                  >
                    <div className="relative aspect-[9/16] overflow-hidden rounded-[16px] bg-slate-100">
                      <img
                        src={getSetupImageUrl(item)}
                        alt={`Livestream Preview ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          const target = e.currentTarget;
                          target.src =
                            'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2.5">
                        <span className="text-[10px] font-black uppercase tracking-wider text-yellow-400">
                          {language === 'en' ? item.tagEn : item.tagId}
                        </span>
                        <span className="text-[11px] font-bold text-white leading-tight mt-0.5">
                          {language === 'en' ? 'Inspect Setup' : 'Lihat Detail'}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* ================= 3D ZOOM & FLIP INSPECTION OVERLAY ================= */}
            {selectedItem && selectedIdx !== null && (
              <div
                onClick={closeCardPreview}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-slate-950/45 backdrop-blur-md animate-backdrop-fade"
                role="dialog"
                aria-modal="true"
                aria-label={language === 'en' ? selectedItem.titleEn : selectedItem.titleId}
              >
                {/* Top-right Close Button */}
                <button
                  type="button"
                  onClick={closeCardPreview}
                  className="absolute top-6 right-6 z-50 w-11 h-11 rounded-full bg-slate-900 hover:bg-black text-white flex items-center justify-center shadow-xl border border-white/15 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="Close preview"
                >
                  <X size={20} />
                </button>

                {/* Center Stage with Prev/Next + 3D Flippable Card */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex flex-col items-center justify-center w-full max-w-2xl"
                >
                  <div className="flex items-center justify-center gap-6 lg:gap-10 w-full">
                    {/* Prev Setup Button */}
                    <button
                      type="button"
                      onClick={(e) => handleCycleCard('prev', e)}
                      className="w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-xl border border-slate-200 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      aria-label="Previous setup"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {/* 3D Perspective Card Container */}
                    <div
                      key={selectedItem.id}
                      onClick={() => setIsFlipped((prev) => !prev)}
                      className="perspective-1200 w-[280px] lg:w-[310px] aspect-[9/16] cursor-pointer animate-card-zoom-in select-none"
                    >
                      <div
                        className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isFlipped ? 'rotate-y-180' : ''
                        }`}
                      >
                        {/* FRONT FACE: Full Livestream Photo */}
                        <div className="absolute inset-0 backface-hidden bg-white p-2 rounded-[30px] shadow-[0_32px_70px_-15px_rgba(15,23,42,0.5)] border border-white">
                          <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-slate-100">
                            <img
                              src={getSetupImageUrl(selectedItem)}
                              alt={language === 'en' ? selectedItem.titleEn : selectedItem.titleId}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                const target = e.currentTarget;
                                target.src =
                                  'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                              }}
                            />
                            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent text-left">
                              <span className="text-[11px] font-black uppercase tracking-widest text-yellow-400">
                                {language === 'en' ? selectedItem.tagEn : selectedItem.tagId} · {String(selectedIdx + 1).padStart(2, '0')}/{String(setupItems.length).padStart(2, '0')}
                              </span>
                              <h4 className="text-base font-extrabold text-white mt-1 leading-snug">
                                {language === 'en' ? selectedItem.titleEn : selectedItem.titleId}
                              </h4>
                            </div>
                          </div>
                        </div>

                        {/* BACK FACE: Studio Setup Specifications & CTA */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-[30px] p-6 lg:p-7 shadow-[0_32px_70px_-15px_rgba(15,23,42,0.5)] border border-yellow-200 flex flex-col justify-between text-left">
                          <div>
                            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                              <span className="text-[11px] font-black uppercase tracking-widest text-yellow-600">
                                {language === 'en' ? selectedItem.tagEn : selectedItem.tagId}
                              </span>
                              <span className="text-xs font-bold text-slate-400 tabular-nums">
                                {String(selectedIdx + 1).padStart(2, '0')} / {String(setupItems.length).padStart(2, '0')}
                              </span>
                            </div>

                            <h4 className="text-xl font-black text-slate-900 leading-tight mb-3">
                              {language === 'en' ? selectedItem.titleEn : selectedItem.titleId}
                            </h4>
                            <p className="text-xs lg:text-sm text-slate-600 leading-relaxed mb-5">
                              {language === 'en' ? selectedItem.descEn : selectedItem.descId}
                            </p>

                            {/* Included Setup Spec List */}
                            <div className="space-y-2.5 pt-3 border-t border-slate-100">
                              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                                {language === 'en' ? 'Included in Setup' : 'Termasuk Dalam Setup'}
                              </p>
                              {(language === 'en'
                                ? selectedItem.highlightsEn
                                : selectedItem.highlightsId
                              ).map((feat, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-2 text-xs font-bold text-slate-800"
                                >
                                  <CheckCircle2
                                    size={15}
                                    className="text-yellow-500 flex-shrink-0 mt-0.5"
                                  />
                                  <span>{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Bottom Action inside Back Card */}
                          <div className="pt-4 border-t border-slate-100">
                            <a
                              href={`${waUrl}?text=${encodeURIComponent(
                                `Halo Visibel Agency, saya tertarik dengan ${
                                  language === 'en' ? selectedItem.titleEn : selectedItem.titleId
                                } untuk live streaming brand saya.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-black text-white font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
                            >
                              <MessageSquare size={15} className="text-yellow-400" />
                              {language === 'en' ? 'Book This Setup' : 'Konsultasi Setup Ini'}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Next Setup Button */}
                    <button
                      type="button"
                      onClick={(e) => handleCycleCard('next', e)}
                      className="w-11 h-11 rounded-full bg-white/95 hover:bg-white text-slate-800 flex items-center justify-center shadow-xl border border-slate-200 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      aria-label="Next setup"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>

                  {/* Bottom Flip Toggle Pill (echoing preview.mp4's "Turn the packet" button) */}
                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-white hover:bg-yellow-50 text-slate-900 font-bold text-xs uppercase tracking-widest border border-slate-200 shadow-xl inline-flex items-center gap-2 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <RotateCw
                      size={14}
                      className={`text-yellow-600 transition-transform duration-500 ${
                        isFlipped ? 'rotate-180' : ''
                      }`}
                    />
                    {isFlipped
                      ? language === 'en'
                        ? 'Show Studio Photo'
                        : 'Lihat Foto Studio'
                      : language === 'en'
                      ? 'Turn the Card'
                      : 'Putar Kartu'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivestreamSetup;
