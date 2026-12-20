import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import heroVideo from '../assets/hero section vd.mp4';
import heroPoster from '../assets/hero.png';
import dolphineImg from '../assets/cute-dolphin-swimming-cartoon-vector-icon-illustration-animal-nature-icon-isolated-flat-vector_138676-14865-Photoroom.png';
import { useBidirectionalDolphin } from '../hooks/useBidirectionalDolphin';

const DYNAMIC_PHRASES: readonly string[] = [
  'Swimming Confidence',
  'Stroke Excellence',
  'Aquatic Skills',
  'Water Confidence',
  'Competitive Training',
];

export interface HeroSectionProps {
  onExploreClick?: () => void;
  onEnquireClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onEnquireClick,
}) => {
  const [phraseIndex, setPhraseIndex] = useState<number>(0);
  const [activeCta, setActiveCta] = useState<'explore' | 'enquire'>('explore');

  const {
    x: ctaDolphinX,
    y: ctaDolphinY,
    tilt: ctaDolphinTilt,
    direction: ctaDirection,
    isVisible: ctaIsVisible,
    containerRef: ctaContainerRef,
    setItemRef: setCtaRef,
    triggerJump: triggerCtaJump,
  } = useBidirectionalDolphin<HTMLDivElement, HTMLDivElement>(activeCta);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % DYNAMIC_PHRASES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#264A5C]"
    >
      {/* Background Video with Poster Fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          className="h-full w-full object-cover object-center animate-video-zoom"
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Subtle localized dark gradient behind left-aligned text only; preserves natural video colours */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
      </div>

      {/* Left-Aligned Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-28 sm:pt-32 sm:pb-32">
        <div className="max-w-3xl">
          {/* Static Introductory Heading + Automatically Cycling Dynamic Phrase */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-black leading-[1.08] tracking-tight text-white mb-6 animate-fade-up drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            <span className="block">Aquatic Excellence.</span>
            <span className="block min-h-[1.15em] overflow-hidden">
              <span
                key={phraseIndex}
                className="inline-block text-[#A3D1E8] animate-phrase-reveal"
              >
                {DYNAMIC_PHRASES[phraseIndex]}
              </span>
            </span>
          </h1>

          {/* Exact Description */}
          <p className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-white/95 max-w-2xl mb-14 animate-fade-up-delay drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
            Experience world-class swimming instruction in state-of-the-art
            heated Olympic pools. From toddler water confidence and adult stroke
            refinement to competitive squad conditioning, Swimora blends
            science-backed technique with a passion for the water.
          </p>

          {/* Two Transparent Interactive CTA Buttons + Bidirectional Dolphin Above */}
          <div ref={ctaContainerRef} className="relative pt-10">
            {/* Dedicated CTA Dolphin Track Above Buttons (visible only during point-to-point jump) */}
            {ctaIsVisible && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-7 overflow-visible"
              >
                {/* Horizontal positioning wrapper */}
                <div
                  className="absolute top-0 flex items-center"
                  style={{
                    transform: `translateX(${ctaDolphinX - 14}px)`,
                  }}
                >
                  {/* Orientation wrapper */}
                  <div className={ctaDirection === 'right' ? '-scale-x-100' : 'scale-x-100'}>
                    {/* Vertical arc & pitch wrapper */}
                    <img
                      src={dolphineImg}
                      alt=""
                      style={{
                        transform: `translateY(${ctaDolphinY}px) rotate(${ctaDolphinTilt}deg)`,
                      }}
                      className="h-6 w-auto object-contain select-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <div ref={setCtaRef('explore')}>
                <a
                  href="#programs"
                  onClick={() => {
                    setActiveCta('explore');
                    triggerCtaJump('explore');
                    onExploreClick?.();
                  }}
                  className="group animate-cta-1 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#A3D1E8] bg-[#A3D1E8]/28 px-6 py-3.5 text-sm sm:text-base font-black text-[#162f3d] [text-shadow:0_1px_2px_rgba(255,255,255,0.8)] transition-all duration-200 hover:bg-[#A3D1E8]/50 hover:border-white hover:-translate-y-0.5 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CCE4DC]"
                >
                  <span>Explore Swimming Programs</span>
                  <ArrowRight
                    className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div ref={setCtaRef('enquire')}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCta('enquire');
                    triggerCtaJump('enquire');
                    onEnquireClick?.();
                  }}
                  className="animate-cta-2 inline-flex items-center justify-center rounded-xl border-2 border-[#A3D1E8] bg-[#A3D1E8]/28 px-6 py-3.5 text-sm sm:text-base font-black text-[#162f3d] [text-shadow:0_1px_2px_rgba(255,255,255,0.8)] transition-all duration-200 hover:bg-[#A3D1E8]/50 hover:border-white hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8]"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
