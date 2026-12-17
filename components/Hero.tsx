import React, { useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import VantaBackground from './VantaBackground';
import RoughHighlight from './RoughHighlight';
import { SOCIAL_MEDIA_DESIGNS, getDesignImageUrl } from './GraphicDesignPortfolio';

type IntroPhase = 'loader' | 'fading' | 'done';

interface FanSlot {
  left: string;
  top: string;
  rot: number;
  z: number;
}

const getFanSlot = (slotIndex: number, total: number): FanSlot => {
  if (total <= 1) {
    return { left: '50%', top: '50%', rot: 0, z: 12 };
  }

  const progress = slotIndex / (total - 1);
  const leftPercent = 8 + progress * 84;
  const isUpperRow = slotIndex % 2 === 0;
  // Gentle arch so cards frame the headline cleanly without obscuring the center letters
  const archOffset = Math.sin(progress * Math.PI) * 5;
  const topPercent = isUpperRow ? 29 - archOffset : 71 + archOffset;
  const tiltMagnitude = 4 + ((slotIndex * 3) % 6);
  const rot = isUpperRow ? -tiltMagnitude : tiltMagnitude;
  const z = 11 + Math.round(Math.sin(progress * Math.PI) * 4);

  return {
    left: `${leftPercent.toFixed(1)}%`,
    top: `${topPercent.toFixed(1)}%`,
    rot,
    z,
  };
};

const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'loader';
  });
  const [fanVisible, setFanVisible] = useState(false);
  const [cycleOffset, setCycleOffset] = useState(0);
  const [hoveredDesignId, setHoveredDesignId] = useState<string | null>(null);

  const partnerLogos = [
    { id: '1_CiIIdbumTS3cKcPwjWX7DFmrq7w0NXA', name: 'TikTok Shop Partner' },
    { id: '1BwBvKarXHrO3y1G34q4EMsSgNlsRqTSC', name: 'TikTok Marketing Partner' },
    { id: '1KGiEEmKt0M28RWs5Y08RZfxH0US-azUX', name: 'TikTok MCN' },
  ];

  // Automatically includes every photo added to Social Media Design
  const featuredDesigns = SOCIAL_MEDIA_DESIGNS;

  // Clean opening intro using only the original Visibel logo before revealing Hero
  useEffect(() => {
    if (introPhase === 'done') {
      const raf = window.requestAnimationFrame(() => setFanVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    if (introPhase === 'loader') {
      const toFade = window.setTimeout(() => {
        setIntroPhase('fading');
      }, 950);
      return () => window.clearTimeout(toFade);
    }

    const toDone = window.setTimeout(() => {
      setIntroPhase('done');
    }, 450);
    return () => window.clearTimeout(toDone);
  }, [introPhase]);

  // Subtle living shuffle of the fanned Social Media Design cards behind the headline
  useEffect(() => {
    if (introPhase !== 'done' || featuredDesigns.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setCycleOffset((prev) => (prev + 1) % featuredDesigns.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [introPhase, featuredDesigns.length]);

  const handleScrollToDesigns = () => {
    const el = document.getElementById('graphic-design');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-12 lg:pt-40 overflow-hidden bg-white">
      {/* Opening Intro Curtain — Original Visibel Logo Only */}
      {introPhase !== 'done' && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[70] bg-white flex items-center justify-center overflow-hidden transition-opacity duration-500 ease-out ${
            introPhase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div
            className={`relative z-10 flex flex-col items-center transition-all duration-500 ease-out ${
              introPhase === 'fading' ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <img
              src="https://lh3.googleusercontent.com/d/1aGXJp0RwVbXlCNxqL_tAfHS5dc23h7nA"
              alt="Visibel Agency Logo"
              className="h-16 sm:h-24 md:h-28 w-auto object-contain select-none"
              referrerPolicy="no-referrer"
            />
            <div className="mt-5 w-44 sm:w-64 h-[3px] bg-slate-200 overflow-hidden rounded-full">
              <div className="w-full h-full bg-yellow-500 animate-intro-line" />
            </div>
          </div>

          {/* Skip button for immediate user control */}
          <button
            type="button"
            onClick={() => setIntroPhase('done')}
            className="absolute bottom-6 right-6 z-20 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      )}

      {/* Interactive Vanta.js 3D Network Background */}
      <VantaBackground
        effect="net"
        className="absolute inset-0 w-full h-full z-0 opacity-75"
        options={{
          backgroundColor: 0xffffff,
          color: 0xeab308,
          points: 9.0,
          maxDistance: 21.0,
          spacing: 19.0,
          showDots: true,
        }}
      />

      {/* Contrast Veil & Bottom Fade to preserve crisp headline legibility */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.85)_0%,rgba(255,255,255,0.35)_60%,rgba(255,255,255,0.9)_100%)]"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
        <div className="absolute top-0 left-[5%] w-[45%] h-[55%] bg-yellow-100/35 blur-[130px] rounded-full"></div>
        <div className="absolute top-[15%] right-0 w-[40%] h-[50%] bg-amber-50/40 blur-[150px] rounded-full"></div>
      </div>

      <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* Preview1 Hero Headline Overlay + Fanned Social Media Design Showcase */}
        <div className="relative max-w-6xl mx-auto min-h-[250px] xs:min-h-[275px] sm:min-h-[360px] md:min-h-[410px] lg:min-h-[440px] flex items-center justify-center mb-6 sm:mb-10 py-8 sm:py-12">
          {/* Sweeping Fanned Social Media Design Cards Behind Headline (auto-synced with SOCIAL_MEDIA_DESIGNS) */}
          <div className="absolute inset-0 flex items-center justify-center">
            {featuredDesigns.map((design, idx) => {
              const slotIndex = (idx + cycleOffset) % featuredDesigns.length;
              const slot = getFanSlot(slotIndex, featuredDesigns.length);
              const isHovered = hoveredDesignId === design.id;
              return (
                <button
                  key={design.id}
                  type="button"
                  onClick={handleScrollToDesigns}
                  onMouseEnter={() => setHoveredDesignId(design.id)}
                  onMouseLeave={() => setHoveredDesignId(null)}
                  aria-label={`${design.title} — Social Media Design`}
                  style={{
                    left: fanVisible ? slot.left : '-18%',
                    top: fanVisible ? slot.top : '38%',
                    zIndex: isHovered ? 35 : slot.z,
                    transform: fanVisible
                      ? `translate(-50%, -50%) rotate(${isHovered ? 0 : slot.rot}deg) scale(${isHovered ? 1.12 : 1})`
                      : 'translate(-50%, -50%) rotate(-16deg) scale(0.82)',
                    opacity: fanVisible ? (isHovered ? 1 : 0.88) : 0,
                    transitionDelay: isHovered ? '0ms' : `${Math.min(idx, 10) * 65}ms`,
                  }}
                  className="group/card absolute w-[68px] h-[68px] xs:w-[82px] xs:h-[82px] sm:w-[126px] sm:h-[126px] md:w-[152px] md:h-[152px] lg:w-[172px] lg:h-[172px] rounded-xl sm:rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_16px_38px_rgba(15,23,42,0.15)] transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_26px_55px_rgba(15,23,42,0.26)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                >
                  <img
                    src={getDesignImageUrl(design)}
                    alt={design.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (!design.src) {
                        e.currentTarget.src = `https://drive.google.com/uc?export=view&id=${design.id}`;
                      }
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Main Headline Layered Cleanly Over a Soft Luminous Cushion for Crystal-Clear Readability */}
          <div className="relative z-20 pointer-events-none text-center px-5 sm:px-10 py-4 sm:py-6 max-w-5xl mx-auto">
            {/* Feathered white radial veil behind text so yellow & dark typography always pop cleanly */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-6 -inset-y-4 sm:-inset-x-12 sm:-inset-y-8 rounded-[48px] bg-[radial-gradient(ellipse_78%_70%_at_50%_50%,rgba(255,255,255,0.97)_0%,rgba(255,255,255,0.92)_46%,rgba(255,255,255,0.62)_74%,rgba(255,255,255,0)_100%)] pointer-events-none"
            />
            <h1 className="relative z-10 isolate text-[28px] xs:text-[34px] sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] font-[950] text-slate-950 leading-[1.16] sm:leading-[1.12] tracking-tight select-none [text-shadow:0_2px_18px_rgba(255,255,255,0.98)]">
              <span className="text-yellow-500 [text-shadow:0_2px_14px_rgba(255,255,255,0.98),0_1.5px_2px_rgba(120,53,15,0.3)]">
                {t('hero.titleHighlight')}
              </span>
              {t('hero.titleMid')}
              <span className="inline">
                <RoughHighlight
                  type="underline"
                  color="#eab308"
                  strokeWidth={4}
                  padding={[0, 2, 2, 2]}
                  delay={250}
                  triggerKey={`${language}-${introPhase === 'done'}`}
                >
                  {t('hero.titleUnderline')}
                </RoughHighlight>
              </span>
              {t('hero.titleEnd')}
            </h1>
          </div>
        </div>

        <div className="text-center">
          {/* Italic Subheadline with Underlined BERES */}
          <p className="relative isolate italic text-base sm:text-2xl md:text-[28px] text-slate-700 mb-10 sm:mb-14 leading-[1.5] max-w-[1100px] mx-auto font-semibold px-2">
            {t('hero.subStart')}
            <span className="inline font-[900] text-slate-900">
              <RoughHighlight
                type="underline"
                color="#eab308"
                strokeWidth={3}
                padding={[0, 2, 2, 2]}
                delay={350}
                triggerKey={`${language}-${introPhase === 'done'}`}
              >
                {t('hero.subHighlight')}
              </RoughHighlight>
            </span>
          </p>

          {/* Platform Partners Section - High Fidelity Glassmorphism card with behind-the-glass gradient spotlight backdrops */}
          <div className="relative max-w-[1300px] mx-auto mt-10 sm:mt-14 group/glass">
            {/* Visual Glass Spotlight Blobs situated directly behind the card to make the glass distortion vividly apparent */}
            <div className="absolute -top-12 left-[10%] w-[220px] sm:w-[320px] h-[150px] sm:h-[220px] bg-sky-400/25 blur-[60px] sm:blur-[80px] rounded-full -z-10 animate-pulse duration-[8000ms]"></div>
            <div className="absolute -bottom-12 right-[15%] w-[250px] sm:w-[350px] h-[180px] sm:h-[250px] bg-yellow-400/30 blur-[70px] sm:blur-[90px] rounded-full -z-10 animate-pulse duration-[6000ms]"></div>
            <div className="absolute top-[20%] left-[45%] w-[200px] sm:w-[280px] h-[120px] sm:h-[200px] bg-pink-400/20 blur-[50px] sm:blur-[70px] rounded-full -z-10 animate-pulse duration-[10000ms]"></div>

            {/* Glass Container */}
            <div className="w-full bg-white/[0.45] backdrop-blur-[24px] border border-white/90 shadow-[0_45px_80px_-20px_rgba(0,0,0,0.08),inset_0_2px_4px_rgba(255,255,255,0.8)] rounded-[32px] p-8 sm:p-14 relative overflow-hidden transition-all duration-500 hover:shadow-[0_50px_100px_-15px_rgba(0,0,0,0.12),inset_0_2px_8px_rgba(255,255,255,1)] hover:border-white hover:bg-white/[0.5]">
              {/* Inner ambient shine reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25 pointer-events-none"></div>
              {/* Soft internal yellow circular highlight */}
              <div className="absolute -top-[50%] -left-[20%] w-[60%] h-[120%] bg-yellow-300/10 blur-[80px] rounded-full pointer-events-none"></div>

              <p className="text-xs sm:text-sm font-black uppercase tracking-[0.3em] text-slate-400 mb-10 relative z-10 select-none">
                Official & Trusted Platform Partners
              </p>

              <div className="flex flex-row items-center justify-center gap-6 sm:gap-16 px-2 overflow-hidden relative z-10">
                {/* TikTok Shop Partner */}
                <div className="flex items-center justify-center transition-all duration-300 hover:scale-[1.05] active:scale-95">
                  <img
                    src={`https://lh3.googleusercontent.com/d/${partnerLogos[0].id}`}
                    alt={partnerLogos[0].name}
                    className="w-[100px] sm:w-[200px] md:w-[240px] lg:w-[260px] h-auto object-contain filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)] brightness-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* TikTok Marketing Partner */}
                <div className="flex items-center justify-center transition-all duration-300 hover:scale-[1.05] active:scale-95">
                  <img
                    src={`https://lh3.googleusercontent.com/d/${partnerLogos[1].id}`}
                    alt={partnerLogos[1].name}
                    className="w-[100px] sm:w-[200px] md:w-[240px] lg:w-[260px] h-auto object-contain filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)] brightness-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* TikTok MCN */}
                <div className="flex items-center justify-center transition-all duration-300 hover:scale-[1.05] active:scale-95">
                  <img
                    src={`https://lh3.googleusercontent.com/d/${partnerLogos[2].id}`}
                    alt={partnerLogos[2].name}
                    className="w-[100px] sm:w-[200px] md:w-[240px] lg:w-[260px] h-auto object-contain filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)] brightness-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
