import React, { useState, useRef, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import {
  MEMBERSHIP_PLANS,
  type BillingCycle,
  type MembershipPlan,
} from '../data/membership';

export interface MembershipSectionProps {
  onSelectPlan?: (planName: string, billing: BillingCycle) => void;
}

interface WaterBubble {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
}

const UNDERWATER_BUBBLES: readonly WaterBubble[] = [
  { id: 1, left: '6%', bottom: '8%', size: 54, duration: '8.5s', delay: '0s' },
  { id: 2, left: '19%', bottom: '18%', size: 78, duration: '10.8s', delay: '1.2s' },
  { id: 3, left: '36%', bottom: '10%', size: 44, duration: '7.6s', delay: '2.0s' },
  { id: 4, left: '52%', bottom: '14%', size: 84, duration: '11.2s', delay: '0.6s' },
  { id: 5, left: '68%', bottom: '20%', size: 62, duration: '9.4s', delay: '1.6s' },
  { id: 6, left: '84%', bottom: '8%', size: 70, duration: '10.0s', delay: '0.9s' },
  { id: 7, left: '93%', bottom: '16%', size: 38, duration: '7.2s', delay: '2.4s' },
];

const SURFACE_BUBBLES: readonly WaterBubble[] = [
  { id: 101, left: '14%', bottom: '100%', size: 22, duration: '5.5s', delay: '0.2s' },
  { id: 102, left: '47%', bottom: '100%', size: 28, duration: '6.2s', delay: '1.5s' },
  { id: 103, left: '79%', bottom: '100%', size: 20, duration: '5.0s', delay: '0.8s' },
];

export const MembershipSection: React.FC<MembershipSectionProps> = ({
  onSelectPlan,
}) => {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Landmark progress mapping with short holds:
  // Entry (0-0.12): 93% (shallow 30-50px band below cards)
  // First swipe (0.28-0.38): 76% (reaches cards' bottom edges)
  // Mid scroll (0.55-0.68): 46% (rises behind lower half & middle of cards)
  // Final (0.88-1.0): 14% (reaches heading area before sticky panel releases)
  const rawWaterY = useTransform(
    scrollYProgress,
    [0, 0.12, 0.28, 0.38, 0.55, 0.68, 0.88, 1],
    ['93%', '93%', '76%', '76%', '46%', '46%', '14%', '14%']
  );

  const waterY = useSpring(rawWaterY, {
    stiffness: 130,
    damping: 26,
    mass: 0.4,
  });

  // Mobile horizontal swipe progress (0 -> 0.5 -> 1) maps water level:
  // Card 1: ~30% water (y = 70%), Card 2: ~60% water (y = 40%), Card 3: ~95% water (y = 5%)
  const mobileSwipeProgress = useMotionValue(0);
  const mobileRawWaterY = useTransform(
    mobileSwipeProgress,
    [0, 0.5, 1],
    ['70%', '40%', '5%']
  );
  const mobileWaterY = useSpring(mobileRawWaterY, {
    stiffness: 140,
    damping: 24,
    mass: 0.4,
  });

  const handleMobileCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    mobileSwipeProgress.set(progress);
    const nextIndex = Math.round(progress * (MEMBERSHIP_PLANS.length - 1));
    if (nextIndex !== activeSlide) {
      setActiveSlide(nextIndex);
    }
  };

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({
      left: index * el.clientWidth,
      behavior: 'smooth',
    });
  };

  const formatINR = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  });

  const formatPrice = (plan: MembershipPlan) => {
    if (billing === 'monthly') {
      return {
        amount: formatINR.format(plan.monthlyPrice),
        period: '/ month',
        isEstimated: false,
      };
    }
    const discountedMonthly = Math.round(plan.monthlyPrice * 0.85);
    return {
      amount: formatINR.format(discountedMonthly),
      period: '/ mo · est. annual (15% off)',
      isEstimated: true,
    };
  };

  return (
    <section
      id="membership"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-gradient-to-b from-[#264A5C] via-[#A3D1E8]/55 to-[#CCE4DC]/45 text-[#264A5C] md:h-[210vh]"
    >
      {/* Sticky Visible Pricing Panel on Desktop (natural scroll on mobile/short screens) */}
      <div className="relative overflow-hidden pt-20 pb-8 md:sticky md:top-0 md:min-h-screen md:flex md:flex-col md:justify-center md:pt-20 md:pb-4">
        {/* Horizontal Scroll-Driven Water Layer anchored to the visible panel */}
        <motion.div
          aria-hidden="true"
          style={{ y: isMobile ? mobileWaterY : waterY }}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        >
          {/* Pale bubbles drifting just above the water surface (unclipped) */}
          <div className="relative w-full h-0">
            {SURFACE_BUBBLES.map((b) => (
              <span
                key={b.id}
                className="absolute rounded-full border border-[#A3D1E8]/70 animate-bubble-float"
                style={{
                  left: b.left,
                  bottom: '8px',
                  width: `${b.size}px`,
                  height: `${b.size}px`,
                  animationDuration: b.duration,
                  animationDelay: b.delay,
                  background:
                    'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.6) 0%, rgba(163,209,232,0.15) 45%, transparent 70%)',
                }}
              />
            ))}
          </div>

          {/* Broad Curved Crests + Three Overlapping Organic Wave Layers + Travelling Highlight */}
          <div className="relative w-full h-14 sm:h-20 -translate-y-[94%] overflow-hidden">
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              style={{ animationPlayState: isInViewport ? 'running' : 'paused' }}
              className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-slow text-[#A3D1E8]/65"
            >
              <path
                d="M0,38 C240,72 480,8 720,38 C960,68 1200,8 1440,38 L1440,80 L0,80 Z"
                fill="currentColor"
              />
            </svg>
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              style={{ animationPlayState: isInViewport ? 'running' : 'paused' }}
              className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-medium text-[#5BA6CC]/55"
            >
              <path
                d="M0,48 C200,14 440,78 720,46 C1000,14 1240,78 1440,48 L1440,80 L0,80 Z"
                fill="currentColor"
              />
            </svg>
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              style={{ animationPlayState: isInViewport ? 'running' : 'paused' }}
              className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-fast text-[#3b8db8]/50"
            >
              <path
                d="M0,54 C180,26 420,76 720,52 C1020,28 1260,74 1440,54 L1440,80 L0,80 Z"
                fill="currentColor"
              />
            </svg>
            {/* Thin travelling surface highlight */}
            <svg
              viewBox="0 0 1440 80"
              preserveAspectRatio="none"
              style={{ animationPlayState: isInViewport ? 'running' : 'paused' }}
              className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-fast text-white/45"
            >
              <path
                d="M0,48 C200,14 440,78 720,46 C1000,14 1240,78 1440,48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          {/* Translucent Aquatic Water Body with Clipped Underwater Bubbles */}
          <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#3b8db8]/75 via-[#266b8e]/70 to-[#1a4358]/75">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#A3D1E8]/40 to-transparent" />
            {UNDERWATER_BUBBLES.map((b) => (
              <span
                key={b.id}
                className="absolute rounded-full border border-white/60 bg-[#A3D1E8]/25 shadow-[inset_0_4px_12px_rgba(255,255,255,0.45)] animate-bubble-float"
                style={{
                  left: b.left,
                  bottom: b.bottom,
                  width: `clamp(28px, ${Math.round(b.size * 0.07)}vw, ${b.size}px)`,
                  height: `clamp(28px, ${Math.round(b.size * 0.07)}vw, ${b.size}px)`,
                  animationDuration: b.duration,
                  animationDelay: b.delay,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Foreground Content (Fits comfortably in 1350x630) */}
        <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
          {/* Horizontal Two-Column Header: Left = Heading/Desc, Right = Billing Toggle */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 mb-4">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 mb-1">
                <span className="h-[2px] w-5 bg-[#A3D1E8] rounded-full" aria-hidden="true" />
                <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#CCE4DC]">
                  TRANSPARENT AQUATIC ACCESS
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1">
                Membership &amp; Pricing Plans
              </h2>

              <p className="text-xs sm:text-sm text-white/90 leading-snug">
                Choose a membership that fits your aquatic routine. Enjoy
                crystal-clear water, premium amenities and priority lane
                scheduling.
              </p>
            </div>

            {/* Enlarged Monthly / Annual Toggle (~204px x 42px) with Sliding Indicator */}
            <div className="flex flex-col items-start lg:items-end gap-1 shrink-0">
              <div
                role="group"
                aria-label="Billing cycle"
                className="relative grid grid-cols-2 w-[204px] h-[42px] items-center rounded-full border border-white/30 bg-white/15 backdrop-blur-md p-1"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-sm transition-transform duration-300 ease-out ${
                    billing === 'annual' ? 'translate-x-full' : 'translate-x-0'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  aria-pressed={billing === 'monthly'}
                  className={`relative z-10 h-full rounded-full px-3 text-sm font-bold transition-colors duration-200 cursor-pointer ${
                    billing === 'monthly'
                      ? 'text-[#264A5C]'
                      : 'text-white/95 hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  aria-pressed={billing === 'annual'}
                  className={`relative z-10 h-full rounded-full px-3 text-sm font-bold transition-colors duration-200 cursor-pointer ${
                    billing === 'annual'
                      ? 'text-[#264A5C]'
                      : 'text-white/95 hover:text-white'
                  }`}
                >
                  Annual
                </button>
              </div>
              <p className="text-[11px] font-semibold text-white/95">
                Annual commitment — Save approximately 15%.
              </p>
            </div>
          </div>

          {/* Mobile Horizontal Scroll-Snap Carousel (< md): One complete card at a time, swipe-controlled water */}
          <div className="md:hidden">
            <div
              ref={carouselRef}
              onScroll={handleMobileCarouselScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Membership plans carousel"
            >
              {MEMBERSHIP_PLANS.map((plan) => {
                const priceInfo = formatPrice(plan);
                return (
                  <div
                    key={plan.id}
                    className={`w-full shrink-0 snap-center rounded-2xl border p-5 backdrop-blur-md flex flex-col justify-between ${
                      plan.featured
                        ? 'border-[#264A5C]/45 bg-white/92 shadow-[0_14px_34px_rgba(38,74,92,0.16)]'
                        : 'border-[#264A5C]/15 bg-white/86'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg font-black text-[#264A5C]">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span className="shrink-0 rounded-full bg-[#A3D1E8]/50 border border-[#264A5C]/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#264A5C]">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1.5 flex-wrap mb-2">
                        <span className="text-2xl font-black text-[#264A5C]">
                          {priceInfo.amount}
                        </span>
                        <span className="text-xs font-bold text-[#264A5C]/75">
                          {priceInfo.period}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[#264A5C]/85 pb-2 mb-3 border-b border-[#264A5C]/15">
                        {plan.audience}
                      </p>

                      <ul className="space-y-1.5 mb-4 font-normal">
                        {plan.benefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <Check
                              className="h-3.5 w-3.5 text-[#264A5C] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="text-xs text-[#264A5C]/90 leading-snug">
                              {benefit}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPlan?.(plan.name, billing)}
                      className={`group w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C] ${
                        plan.featured
                          ? 'bg-[#264A5C] text-white hover:bg-[#1d3a48]'
                          : 'border border-[#264A5C]/45 bg-transparent text-[#264A5C] hover:bg-[#264A5C]/10 hover:border-[#264A5C]'
                      }`}
                    >
                      <span>Select &amp; Enquire</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Pagination Dots */}
            <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Membership plan slides">
              {MEMBERSHIP_PLANS.map((plan, idx) => (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`View ${plan.name}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeSlide === idx
                      ? 'w-6 bg-[#264A5C]'
                      : 'w-2 bg-[#264A5C]/30 hover:bg-[#264A5C]/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Aceternity Bento Grid adapted to 3 equal-width cards with 32px desktop gap */}
          <BentoGrid className="hidden md:grid max-w-[1220px] md:auto-rows-auto md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {MEMBERSHIP_PLANS.map((plan) => {
              const priceInfo = formatPrice(plan);
              return (
                <BentoGridItem
                  key={plan.id}
                  className={`min-w-0 h-full justify-between space-y-0 rounded-2xl p-4 sm:p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                    plan.featured
                      ? 'border-[#264A5C]/45 bg-white/92 shadow-[0_14px_34px_rgba(38,74,92,0.16)]'
                      : 'border-[#264A5C]/15 bg-white/82 hover:bg-white/92'
                  }`}
                  header={
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-black text-[#264A5C]">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span className="shrink-0 rounded-full bg-[#A3D1E8]/50 border border-[#264A5C]/20 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.12em] uppercase text-[#264A5C]">
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1.5 flex-wrap mb-2">
                        <span className="text-2xl sm:text-3xl font-black text-[#264A5C]">
                          {priceInfo.amount}
                        </span>
                        <span className="text-xs font-bold text-[#264A5C]/75">
                          {priceInfo.period}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[#264A5C]/85 pb-2 mb-2 border-b border-[#264A5C]/15">
                        {plan.audience}
                      </p>
                    </div>
                  }
                  title={
                    <ul className="space-y-1 mb-3 font-normal">
                      {plan.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <Check
                            className="h-3.5 w-3.5 text-[#264A5C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="text-xs text-[#264A5C]/90 leading-snug">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  }
                  description={
                    <button
                      type="button"
                      onClick={() => onSelectPlan?.(plan.name, billing)}
                      className={`group w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C] ${
                        plan.featured
                          ? 'bg-[#264A5C] text-white hover:bg-[#1d3a48]'
                          : 'border border-[#264A5C]/45 bg-transparent text-[#264A5C] hover:bg-[#264A5C]/10 hover:border-[#264A5C]'
                      }`}
                    >
                      <span>Select &amp; Enquire</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  }
                />
              );
            })}
          </BentoGrid>

          {/* Borderless High-Contrast Notice Directly Over Animated Water */}
          <p className="mt-4 mx-auto text-center text-[11px] sm:text-xs font-extrabold text-[#102A36] max-w-4xl leading-snug [text-shadow:0_1px_2px_rgba(255,255,255,0.65)]">
            Transparent Membership Note: Membership rates and schedules are
            customizable placeholders. Admission depends on cohort availability
            and personal swimming assessment. Family and corporate passes are
            available on request.
          </p>
        </div>
      </div>
    </section>
  );
};
