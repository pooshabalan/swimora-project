import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import type { TrainerProfile } from '../data/trainers';

export interface CoachProfileProps {
  trainer: TrainerProfile;
  actionSlot?: React.ReactNode;
}

export const CoachProfile: React.FC<CoachProfileProps> = ({
  trainer,
  actionSlot,
}) => {
  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center py-6 sm:py-8 border-b border-[#264A5C]/15 last:border-b-0"
    >
      {/* Left: Editorial Coach Details (No card boxes or glassmorphism) */}
      <div className="lg:col-span-6 space-y-2.5">
        {/* Experience */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
          }}
          className="text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase text-[#264A5C]/75"
        >
          {trainer.experience}
        </motion.p>

        {/* Coach Name */}
        <motion.h3
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className="text-3xl sm:text-4xl font-black tracking-tight text-[#264A5C]"
        >
          {trainer.name}
        </motion.h3>

        {/* Designation */}
        <motion.p
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.45, delay: 0.14 } },
          }}
          className="text-base sm:text-lg font-bold text-[#264A5C]/85"
        >
          {trainer.designation}
        </motion.p>

        {/* Specialization */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, delay: 0.2 } },
          }}
          className="pt-2 border-t border-[#264A5C]/15"
        >
          <span className="block text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#264A5C]/65 mb-1">
            Specialization
          </span>
          <p className="text-sm sm:text-base font-bold text-[#264A5C]">
            {trainer.specialization}
          </p>
        </motion.div>

        {/* Credentials & Certifications (staggered) */}
        <div className="pt-1">
          <span className="block text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#264A5C]/65 mb-2">
            Credentials &amp; Certifications
          </span>
          <ul className="space-y-1.5">
            {trainer.credentials.map((cred, idx) => (
              <motion.li
                key={cred}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.4, delay: 0.26 + idx * 0.07 },
                  },
                }}
                className="flex items-start gap-2.5"
              >
                <Check
                  className="h-4 w-4 text-[#264A5C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-[#264A5C]/90">
                  {cred}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Description */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.42 } },
          }}
          className="pt-1 text-sm sm:text-base text-[#1e3b4a] leading-relaxed"
        >
          {trainer.description}
        </motion.p>

        {/* Optional Action Button immediately below description (20-24px spacing) */}
        {actionSlot && <div className="pt-5">{actionSlot}</div>}
      </div>

      {/* Right: Large Editorial Coach Photograph */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20, scale: 0.98 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        className="lg:col-span-6"
      >
        <div className="overflow-hidden rounded-2xl aspect-[16/10] lg:max-h-[340px]">
          <img
            src={trainer.image}
            alt={trainer.imageAlt}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </motion.div>
    </motion.article>
  );
};
