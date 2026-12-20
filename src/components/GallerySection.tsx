import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  type GalleryCategory,
  type GalleryImageItem,
} from '../data/gallery';
import { GalleryWaveBackground } from './GalleryWaveBackground';
import { GalleryImage } from './GalleryImage';
import { CharacterReveal } from './CharacterReveal';

function chunkIntoPairs(
  items: readonly GalleryImageItem[]
): GalleryImageItem[][] {
  const pairs: GalleryImageItem[][] = [];
  for (let i = 0; i < items.length; i += 2) {
    pairs.push(items.slice(i, i + 2));
  }
  return pairs;
}

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>('All Photographs');
  const [isInViewport, setIsInViewport] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredImages =
    activeCategory === 'All Photographs'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const imagePairs = chunkIntoPairs(filteredImages);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#A3D1E8] py-16 sm:py-20 lg:py-24 text-[#264A5C]"
    >
      <GalleryWaveBackground isPaused={!isInViewport} />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="h-[2px] w-8 bg-[#264A5C] rounded-full" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#264A5C]">
              Visual Showcase
            </span>
          </div>

          <CharacterReveal
            text="The Life & Light of Swimora"
            as="h2"
            className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#264A5C] mb-3"
          />

          <p className="text-sm sm:text-base lg:text-lg text-[#1e3b4a] leading-relaxed">
            A glimpse inside our sun-filled natatorium, active coaching
            sessions, and serene evening laps.
          </p>
        </div>

        {/* Minimal Transparent Category Filters */}
        <div
          role="tablist"
          aria-label="Filter gallery photographs by category"
          className="flex flex-wrap items-center gap-4 sm:gap-7 border-b border-[#264A5C]/20 mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`relative pb-3 text-xs sm:text-sm font-extrabold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C] ${
                  isSelected
                    ? 'text-[#264A5C]'
                    : 'text-[#264A5C]/65 hover:text-[#264A5C]'
                }`}
              >
                {category}
                {isSelected && (
                  <motion.span
                    layoutId="gallery-filter-underline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#264A5C]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Side-by-Side 1:1 Square Paired Gallery Layout */}
        <div className="space-y-8 sm:space-y-12">
          {imagePairs.map((pair, pairIdx) => (
            <div
              key={`${activeCategory}-pair-${pairIdx}`}
              className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 justify-items-center"
            >
              {pair.map((item, idxInPair) => (
                <GalleryImage
                  key={item.id}
                  item={item}
                  indexInPair={idxInPair}
                  isLazy={pairIdx > 0}
                  isPaused={!isInViewport}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
