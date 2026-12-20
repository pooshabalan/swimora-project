import React, { useState, useRef, useEffect, useCallback } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import {
  ActivityIcon,
  ShieldCheckIcon,
  TargetIcon,
  DropletsIcon,
} from '@animateicons/react/lucide';
import swimmerImg from '../assets/about/precision-coaching-natatorium.webp';
import { BubbleBackground, CursorBubble } from './BubbleBackground';
import { AnimatedHeading } from './AnimatedHeading';

interface AnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface PillarItem {
  title: string;
  description: string;
  icon: React.ForwardRefExoticComponent<
    { size?: number; className?: string } & React.RefAttributes<AnimatedIconHandle>
  >;
}

const DYNAMIC_AQUATIC_PHRASES: readonly string[] = [
  'Aquatic Experience',
  'Aquatic Excellence',
  'Aquatic Confidence',
  'Aquatic Wellness',
  'Aquatic Mastery',
];

const FEATURE_POINTS: readonly string[] = [
  'FINA & Red Cross-certified coaching methodology.',
  'Personalized swimmer progress tracking and assessment.',
  'Olympic 50m pool & heated 32°C hydrotherapy basin.',
];

const SAFETY_HEADING = 'Safety & Technique First';
const SAFETY_DESCRIPTION =
  'Age-appropriate water safety and survival drills are built into every swimming program.';

const AQUATIC_PILLARS: readonly PillarItem[] = [
  {
    title: 'Technique Over Strain',
    description:
      'We prioritize hydrodynamic alignment, balanced body position, and effortless breath over brute effort.',
    icon: ActivityIcon,
  },
  {
    title: 'Water Safety First & Always',
    description:
      'Every session reinforces treading, survival flotation, and water confidence before advancing to distance.',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Individualized Progression',
    description:
      'No swimmer is rushed. We tailor drill progressions to individual biomechanics, lung capacity, and goals.',
    icon: TargetIcon,
  },
  {
    title: 'Pristine Aquatic Health',
    description:
      'Our hospital-grade UV and ozone filtration reduces harsh chloramines, protecting skin, eyes, and lungs.',
    icon: DropletsIcon,
  },
];

interface ScrollPillarCardProps {
  pillar: PillarItem;
  index: number;
  scrollYProgress: MotionValue<number>;
}

const ScrollPillarCard: React.FC<ScrollPillarCardProps> = ({
  pillar,
  index,
  scrollYProgress,
}) => {
  const Icon = pillar.icon;
  const iconRef = useRef<AnimatedIconHandle | null>(null);
  const start = 0.08 + index * 0.14;
  const end = Math.min(start + 0.28, 0.92);

  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [36, 0]);
  const scale = useTransform(scrollYProgress, [start, end], [0.96, 1]);

  const handleActivate = () => iconRef.current?.startAnimation();
  const handleDeactivate = () => iconRef.current?.stopAnimation();

  return (
    <motion.article
      style={{ opacity, y, scale }}
      tabIndex={0}
      onMouseEnter={handleActivate}
      onMouseLeave={handleDeactivate}
      onFocus={handleActivate}
      onBlur={handleDeactivate}
      className="relative flex flex-col h-full overflow-hidden rounded-2xl border border-[#A3D1E8]/35 bg-[#A3D1E8]/12 backdrop-blur-md p-6 sm:p-7 transition-colors duration-300 hover:bg-[#A3D1E8]/22 hover:border-[#CCE4DC]/65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8]"
    >
      <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A3D1E8]/40 bg-[#A3D1E8]/15 text-[#A3D1E8]">
        <Icon ref={iconRef} size={36} className="text-[#A3D1E8]" />
      </div>

      <h4 className="text-lg sm:text-xl font-extrabold text-white mb-2.5">
        {pillar.title}
      </h4>

      <p className="text-sm text-white/85 leading-relaxed">
        {pillar.description}
      </p>
    </motion.article>
  );
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pillarsRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: pillarsScrollProgress } = useScroll({
    target: pillarsRef,
    offset: ['start 0.9', 'center 0.55'],
  });

  const [inView, setInView] = useState(false);
  const [pillarsInView, setPillarsInView] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [cursorBubbles, setCursorBubbles] = useState<CursorBubble[]>([]);
  const [typedHeadingLen, setTypedHeadingLen] = useState(0);
  const [typedDescLen, setTypedDescLen] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setTypedHeadingLen(SAFETY_HEADING.length);
      setTypedDescLen(SAFETY_DESCRIPTION.length);
      return;
    }

    let h = 0;
    let d = 0;
    const timer = window.setInterval(() => {
      if (h < SAFETY_HEADING.length) {
        h += 1;
        setTypedHeadingLen(h);
      } else if (d < SAFETY_DESCRIPTION.length) {
        d += 1;
        setTypedDescLen(d);
      } else {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [inView]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % DYNAMIC_AQUATIC_PHRASES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  const lastSpawnRef = useRef<number>(0);
  const nextIdRef = useRef<number>(1);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setInView(true);
      setPillarsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === sectionRef.current && entry.isIntersecting) {
            setInView(true);
          }
          if (entry.target === pillarsRef.current && entry.isIntersecting) {
            setPillarsInView(true);
          }
        });
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (pillarsRef.current) observer.observe(pillarsRef.current);

    return () => {
      observer.disconnect();
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  const spawnBubblesAt = useCallback((clientX: number, clientY: number, count: number) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;

    const newBubbles: CursorBubble[] = [];
    for (let i = 0; i < count; i++) {
      const id = nextIdRef.current++;
      const x = clientX - rect.left + (Math.random() * 40 - 20);
      const y = clientY - rect.top + (Math.random() * 30 - 15);
      const size =
        Math.random() < 0.15
          ? Math.floor(Math.random() * 16) + 92
          : Math.floor(Math.random() * 45) + 45;
      const isMint = id % 2 === 0;
      newBubbles.push({ id, x, y, size, isMint });

      const timer = window.setTimeout(() => {
        setCursorBubbles((prev) => prev.filter((b) => b.id !== id));
      }, 1350);
      timersRef.current.push(timer);
    }

    setCursorBubbles((prev) => [...prev.slice(-(12 - count)), ...newBubbles]);
  }, []);

  const handleMouseEnter = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches
      ) {
        return;
      }
      spawnBubblesAt(e.clientX, e.clientY, 1);
    },
    [spawnBubblesAt]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(pointer: coarse)').matches
      ) {
        return;
      }

      const now = performance.now();
      if (now - lastSpawnRef.current < 85) return;
      lastSpawnRef.current = now;

      spawnBubblesAt(e.clientX, e.clientY, 1);
    },
    [spawnBubblesAt]
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#264A5C] via-[#1f3d4c] to-[#264A5C] pt-20 pb-12 sm:pt-22 sm:pb-14 compact-viewport-section text-white"
    >
      <BubbleBackground cursorBubbles={cursorBubbles} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* A. Intro Heading */}
        <div
          className={`max-w-5xl mb-5 sm:mb-6 transition-all duration-700 ease-out ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Editorial Eyebrow Heading (no rectangular box or border) */}
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[2px] w-8 bg-[#A3D1E8] rounded-full" aria-hidden="true" />
            <span className="text-xs font-extrabold tracking-[0.22em] uppercase text-[#CCE4DC]">
              THE SWIMORA STANDARD
            </span>
          </div>

          <h2 className="flex flex-wrap md:flex-nowrap items-baseline gap-x-3 text-2xl sm:text-3xl lg:text-[2.35rem] xl:text-[2.6rem] font-black leading-[1.15] tracking-tight text-white mb-2">
            <span className="shrink-0">Redefining the</span>
            <span className="inline-block overflow-hidden">
              <span
                key={phraseIndex}
                className="inline-block text-[#A3D1E8] animate-phrase-reveal"
              >
                {DYNAMIC_AQUATIC_PHRASES[phraseIndex]}
              </span>
            </span>
          </h2>

          <p className="max-w-3xl text-sm sm:text-base text-white/85 leading-snug">
            Swimora transforms health, confidence and safety through world-class
            aquatic training for every age and skill level.
          </p>
        </div>

        {/* B. Main Split Layout (Fits cleanly in 1350x630 together with Intro) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-10 sm:mb-12">
          {/* Left Side */}
          <div
            className={`lg:col-span-6 space-y-2.5 transition-all duration-700 delay-100 ease-out ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <AnimatedHeading
              text="Precision Coaching in a Clean, Purpose-Built Natatorium"
              accentWords={['Purpose-Built', 'Natatorium']}
              accentClassName="text-[#CCE4DC]"
              inView={inView}
              as="h3"
              baseDelayMs={100}
              className="text-xl sm:text-2xl font-extrabold leading-snug text-white"
            />

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              From beginners to competitive athletes, expert coaching develops
              water confidence, safe technique, efficient movement and
              progressive mastery.
            </p>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Advanced UV and ozone purification ensures crystal-clear,
              low-chloramine water for a healthier swimming experience.
            </p>

            <ul className="space-y-1.5 pt-0.5">
              {FEATURE_POINTS.map((point, idx) => (
                <li
                  key={point}
                  style={{ transitionDelay: `${180 + idx * 90}ms` }}
                  className={`flex items-start gap-2.5 transition-all duration-500 ease-out ${
                    inView
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-3'
                  }`}
                >
                  <CheckCircle2
                    className="h-4 w-4 sm:h-5 sm:w-5 text-[#A3D1E8] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-white/95">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side: Compact Swimmer Photo + Direct Typewriter Text (No Box) */}
          <div
            className={`lg:col-span-6 transition-all duration-700 delay-200 ease-out ${
              inView
                ? 'opacity-100 scale-100 translate-y-0'
                : 'opacity-0 scale-[0.97] translate-y-6'
            }`}
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#A3D1E8]/30 shadow-[0_16px_40px_rgba(0,0,0,0.32)]">
              <img
                src={swimmerImg}
                alt="Swimmer training in a premium indoor Swimora natatorium"
                className="w-full h-[240px] sm:h-[275px] lg:h-[295px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              {/* Direct Text Overlay with One-Shot Typewriter Reveal (No Container Box) */}
              <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                <h4 className="min-h-[1.6rem] text-base sm:text-lg font-extrabold text-[#A3D1E8] mb-1 [text-shadow:0_2px_8px_rgba(0,0,0,0.75)]">
                  {SAFETY_HEADING.slice(0, typedHeadingLen)}
                </h4>
                <p className="min-h-[2.4rem] text-xs sm:text-sm font-medium text-white leading-relaxed [text-shadow:0_1px_6px_rgba(0,0,0,0.8)]">
                  {SAFETY_DESCRIPTION.slice(0, typedDescLen)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* C. Our Aquatic Pillars */}
        <div ref={pillarsRef}>
          <div className="mb-10">
            <AnimatedHeading
              text="Our Aquatic Pillars"
              accentWords={['Pillars']}
              inView={pillarsInView}
              as="h3"
              className="text-2xl sm:text-3xl font-black text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {AQUATIC_PILLARS.map((pillar, idx) => (
              <ScrollPillarCard
                key={pillar.title}
                pillar={pillar}
                index={idx}
                scrollYProgress={pillarsScrollProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
