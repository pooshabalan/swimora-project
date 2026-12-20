import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import pavilionImg from '../assets/contact/contact-hero-pavilion.webp';
import { CharacterReveal } from './CharacterReveal';

export const ContactHero: React.FC = () => {
  const scrollToLocation = () => {
    document
      .getElementById('contact-location')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#264A5C]">
      {/* Background Photograph (always visible, never gated at opacity: 0) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
      >
        <img
          src={pavilionImg}
          alt="Luxury coastal aquatic pavilion at sunset"
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle dark gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/55" />
      </div>

      {/* Centered Content Directly Over Photograph (No Card or Box) */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-xs sm:text-sm font-extrabold tracking-[0.24em] uppercase text-[#CCE4DC] mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
        >
          Connect With Swimora
        </motion.p>

        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-black leading-[1.08] tracking-tight mb-6 drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)]">
          <CharacterReveal
            text="Begin Your"
            as="span"
            charDelayMs={28}
            className="block text-white"
          />
          <CharacterReveal
            text="Aquatic Journey"
            as="span"
            charDelayMs={28}
            className="block text-[#A3D1E8]"
          />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base sm:text-lg md:text-xl font-normal text-white/95 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
        >
          Speak with an aquatic advisor, book an introductory swimming
          assessment, or tour our Olympic natatorium.
        </motion.p>

        {/* Minimal Downward Chevron to Screen 02 */}
        <motion.button
          type="button"
          onClick={scrollToLocation}
          aria-label="Scroll to Pavilion Location and Hours"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-200 hover:border-[#A3D1E8] hover:text-[#A3D1E8] hover:translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8]"
        >
          <ChevronDown className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      </div>
    </div>
  );
};
