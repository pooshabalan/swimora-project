import React, { useState } from 'react';
import { motion } from 'motion/react';
import type { GalleryImageItem } from '../data/gallery';

export interface GalleryImageProps {
  item: GalleryImageItem;
  indexInPair: number;
  isLazy?: boolean;
  isPaused?: boolean;
}

export const GalleryImage: React.FC<GalleryImageProps> = ({
  item,
  indexInPair,
  isLazy = true,
  isPaused = false,
}) => {
  const [tapped, setTapped] = useState(false);

  const floatDuration = `${5.8 + (indexInPair % 2) * 1.4}s`;
  const floatDelay = `${indexInPair * 0.9}s`;

  return (
    /* 1. Scroll-reveal wrapper */
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.6,
        delay: indexInPair * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full flex justify-center"
    >
      {/* 2. Gentle continuous floating wrapper */}
      <div
        className="animate-gallery-float w-full max-w-[440px] lg:max-w-[460px]"
        style={{
          animationDuration: floatDuration,
          animationDelay: floatDelay,
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {/* 3. Hover / focus / mobile-tap zoom & caption reveal wrapper (strict 1:1 square) */}
        <div
          tabIndex={0}
          role="button"
          aria-pressed={tapped}
          aria-label={`${item.title} — ${item.description}`}
          onClick={() => setTapped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setTapped((prev) => !prev);
            }
          }}
          className="group relative overflow-hidden rounded-2xl aspect-square w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C]"
        >
          <img
            src={item.image}
            alt={item.alt}
            loading={isLazy ? 'lazy' : 'eager'}
            className={`h-full w-full object-cover object-center transition-transform duration-900 ease-out group-hover:scale-[1.07] group-focus-visible:scale-[1.07] ${
              tapped ? 'scale-[1.07]' : 'scale-100'
            }`}
          />

          {/* Subtle bottom-to-top dark gradient (hidden by default) */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 ${
              tapped ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Staggered Caption directly over the photograph (no box or blur) */}
          <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col justify-end pointer-events-none">
            <span
              className={`text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-[#A3D1E8] mb-1 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 ${
                tapped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
            >
              {item.category}
            </span>

            <h3
              className={`text-xl sm:text-2xl font-black text-white mb-1 transition-all duration-500 delay-75 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 ${
                tapped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              {item.title}
            </h3>

            <p
              className={`text-xs sm:text-sm text-white/90 max-w-2xl leading-relaxed transition-all duration-500 delay-150 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 ${
                tapped ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              {item.description}
            </p>
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
};
