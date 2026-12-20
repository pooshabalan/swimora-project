import React, { useEffect, useRef, useState } from 'react';

export interface CharacterRevealProps {
  text: string;
  as?: 'h2' | 'h3' | 'h4' | 'span';
  className?: string;
  charDelayMs?: number;
}

export const CharacterReveal: React.FC<CharacterRevealProps> = ({
  text,
  as: Tag = 'h3',
  className = '',
  charDelayMs = 18,
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasTriggered) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setVisibleCount(text.length);
      setHasTriggered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasTriggered, text.length]);

  useEffect(() => {
    if (!hasTriggered || visibleCount >= text.length) return;

    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev + 1 >= text.length) {
          window.clearInterval(timer);
          return text.length;
        }
        return prev + 1;
      });
    }, charDelayMs);

    return () => window.clearInterval(timer);
  }, [hasTriggered, visibleCount, text.length, charDelayMs]);

  return (
    <Tag ref={ref} aria-label={text} className={`relative ${className}`}>
      {/* Invisible full text reserves exact layout space to prevent layout shifts */}
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      {/* Revealed characters positioned cleanly over reserved space */}
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, visibleCount)}
      </span>
    </Tag>
  );
};
