import React, { useEffect, useState } from 'react';
import { useLanguage } from './LanguageContext';
import VantaBackground from './VantaBackground';
import RoughHighlight from './RoughHighlight';
import { SOCIAL_MEDIA_DESIGNS } from './GraphicDesignPortfolio';

type IntroPhase = 'loader' | 'showcase' | 'done';

const FAN_SLOTS = [
  { left: '16%', top: '44%', rot: -9, z: 11 },
  { left: '28%', top: '56%', rot: 5, z: 12 },
  { left: '40%', top: '42%', rot: -5, z: 13 },
  { left: '52%', top: '55%', rot: 4, z: 14 },
  { left: '64%', top: '43%', rot: -6, z: 13 },
  { left: '75%', top: '56%', rot: 7, z: 12 },
  { left: '85%', top: '46%', rot: -3, z: 11 },
];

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

  const featuredDesigns = SOCIAL_MEDIA_DESIGNS.slice(0, 7);

  // Sequence matching preview1.mp4:
  // 0.00s - 0.85s: White curtain + VISIBEL wordmark + bottom progress line
  // 0.85s - 2.40s: Social Media Design image rises full-bleed, scales down into framed card, fades out
  // 2.40s+: Hero revealed & Social Media Design cards fan smoothly behind VISIBEL
  useEffect(() => {
    if (introPhase === 'done') {
      const raf = window.requestAnimationFrame(() => setFanVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const toShowcase = window.setTimeout(() => {
      setIntroPhase('showcase');
    }, 850);

    const toDone = window.setTimeout(() => {
      setIntroPhase('done');
    }, 2400);

    return () => {
      window.clearTimeout(toShowcase);
      window.clearTimeout(toDone);
    };
  }, [introPhase]);

  // Subtle living shuffle of the fanned Social Media Design cards behind VISIBEL
  useEffect(() => {
    if (introPhase !== 'done') return;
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
      {/* Preview1-inspired Opening Intro Curtain (00:00 -> 00:03) */}
      {introPhase !== 'done' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[70] bg-white flex items-center justify-center overflow-hidden"
        >
          {/* Stage 1: Minimalist Visibel Logo + progress underline */}
          <div
            className={`relative z-10 flex flex-col items-center transition-opacity duration-300 ${
              introPhase === 'loader' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src="https://lh3.googleusercontent.com/d/1aGXJp0RwVbXlCNxqL_tAfHS5dc23h7nA"
              alt="Visibel Agency Logo"
              className="h-14 sm:h-20 md:h-24 w-auto object-contain brightness-0 select-none"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 w-44 sm:w-64 h-[3px] bg-slate-200 overflow-hidden rounded-full">
              <div className="w-full h-full bg-slate-900 animate-intro-line" />
            </div>
          </div>

          {/* Stage 2: Rising Social Media Design showcase zooming into centered frame */}
          {introPhase === 'showcase' && (
            <div className="absolute inset-0 flex items-center justify-center bg-white">
              <div className="animate-intro-stage w-full h-full max-w-[1120px] max-h-[82vh] overflow-hidden shadow-[0_35px_90px_rgba(15,23,42,0.22)] bg-slate-100">
                <img
                  src={`https://lh3.googleusercontent.com/d/${featuredDesigns[0].id}`}
                  alt={featuredDesigns[0].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = `https://drive.google.com/uc?export=view&id=${featuredDesigns[0].id}`;
                  }}
                />
              </div>
            </div>
          )}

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
        <div className="relative max-w-6xl mx-auto min-h-[190px] xs:min-h-[215px] sm:min-h-[285px] md:min-h-[330px] lg:min-h-[360px] flex items-center justify-center mb-6 sm:mb-10 py-6 sm:py-10">
          {/* Sweeping Fanned Social Media Design Cards Behind Headline */}
          <div className="absolute inset-0 flex items-center justify-center">
            {featuredDesigns.map((design, idx) => {
              const slot = FAN_SLOTS[(idx + cycleOffset) % FAN_SLOTS.length];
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
                    zIndex: isHovered ? 30 : slot.z,
                    transform: fanVisible
                      ? `translate(-50%, -50%) rotate(${isHovered ? 0 : slot.rot}deg) scale(${isHovered ? 1.1 : 1})`
                      : 'translate(-50%, -50%) rotate(-16deg) scale(0.82)',
                    opacity: fanVisible ? 1 : 0,
                    transitionDelay: isHovered ? '0ms' : `${idx * 75}ms`,
                  }}
                  className="group/card absolute w-[76px] h-[76px] xs:w-[92px] xs:h-[92px] sm:w-[138px] sm:h-[138px] md:w-[166px] md:h-[166px] lg:w-[188px] lg:h-[188px] rounded-xl sm:rounded-2xl overflow-hidden bg-white border-2 border-white shadow-[0_18px_42px_rgba(15,23,42,0.16)] transition-all duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-[0_26px_55px_rgba(15,23,42,0.24)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                >
                  <img
                    src={`https://lh3.googleusercontent.com/d/${design.id}`}
                    alt={design.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = `https://drive.google.com/uc?export=view&id=${design.id}`;
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Main Headline Layered Cleanly Over the Fanned Cards */}
          <div className="relative z-20 pointer-events-none text-center px-2 max-w-5xl mx-auto">
            <h1 className="relative isolate text-[28px] xs:text-[34px] sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] font-[950] text-slate-950 leading-[1.16] sm:leading-[1.12] tracking-tight select-none [text-shadow:0_2px_22px_rgba(255,255,255,0.96),0_0_10px_rgba(255,255,255,0.9)]">
              <span className="text-yellow-500 [text-shadow:0_2px_20px_rgba(255,255,255,0.95),0_1px_4px_rgba(15,23,42,0.22)]">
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
