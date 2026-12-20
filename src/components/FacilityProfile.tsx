import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import type { FacilityItem } from '../data/facilities';
import { CharacterReveal } from './CharacterReveal';

export interface FacilityProfileProps {
  facility: FacilityItem;
  index: number;
}

export const FacilityProfile: React.FC<FacilityProfileProps> = ({
  facility,
  index,
}) => {
  // Facility 01 & 03: image left (order-1), content right (order-2)
  // Facility 02 & 04: content left (order-1), image right (order-2)
  const isImageRight = index % 2 === 1;

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center py-6 sm:py-8 border-b border-[#264A5C]/15 last:border-b-0"
    >
      {/* Facility Photograph with Slow Hover Zoom */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 18 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        className={`lg:col-span-6 ${
          isImageRight ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="group overflow-hidden rounded-2xl aspect-[16/10]">
          <img
            src={facility.image}
            alt={facility.imageAlt}
            className="h-full w-full object-cover object-center transition-transform duration-800 ease-in-out group-hover:scale-[1.06]"
          />
        </div>
      </motion.div>

      {/* Editorial Facility Content */}
      <div
        className={`lg:col-span-6 space-y-2.5 ${
          isImageRight ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <CharacterReveal
          text={facility.title}
          as="h3"
          className="text-xl sm:text-2xl lg:text-[1.65rem] font-black tracking-tight text-[#264A5C] leading-snug"
        />

        <motion.p
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.45, delay: 0.16 } },
          }}
          className="text-xs sm:text-sm font-extrabold tracking-wide text-[#264A5C]/85 pb-2 border-b border-[#264A5C]/15"
        >
          {facility.specifications}
        </motion.p>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.24 } },
          }}
          className="text-xs sm:text-sm text-[#1e3b4a] leading-relaxed"
        >
          {facility.description}
        </motion.p>

        <ul className="space-y-1.5 pt-1">
          {facility.features.map((feat, idx) => (
            <motion.li
              key={feat}
              variants={{
                hidden: { opacity: 0, x: -8 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { duration: 0.35, delay: 0.3 + idx * 0.07 },
                },
              }}
              className="flex items-start gap-2"
            >
              <Check
                className="h-4 w-4 text-[#264A5C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="text-xs sm:text-sm font-semibold text-[#264A5C]/90">
                {feat}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};
