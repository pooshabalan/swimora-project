import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  Tag,
  Calendar,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import {
  SWIMORA_PROGRAMS,
  PROGRAM_CATEGORIES,
  type ProgramCategory,
  type ProgramItem,
} from '../data/programs';

export interface ProgramsSectionProps {
  selectedCategory?: ProgramCategory;
  onCategoryChange?: (category: ProgramCategory) => void;
  onEnquireClick?: (programTitle: string) => void;
  onWhatsAppClick?: (programTitle: string) => void;
}

interface ProgramShowcaseCardProps {
  program: ProgramItem;
  index: number;
  onEnquireClick?: (programTitle: string) => void;
  onWhatsAppClick?: (programTitle: string) => void;
}

const ProgramShowcaseCard: React.FC<ProgramShowcaseCardProps> = ({
  program,
  index,
  onEnquireClick,
  onWhatsAppClick,
}) => {
  const isReversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group rounded-3xl border border-[#264A5C]/15 bg-white/60 backdrop-blur-md p-4 sm:p-5 lg:p-6 shadow-[0_12px_32px_rgba(38,74,92,0.08)] transition-colors duration-300 hover:bg-white/80 hover:border-[#264A5C]/35"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-center">
        {/* Program Image */}
        <div
          className={`lg:col-span-4 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="relative overflow-hidden rounded-2xl border border-[#264A5C]/15 aspect-[16/10]">
            <img
              src={program.image}
              alt={program.imageAlt}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#264A5C]/45 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 rounded-lg border border-[#A3D1E8]/50 bg-[#264A5C]/85 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-extrabold tracking-[0.16em] text-[#A3D1E8]">
              PROGRAM {program.number}
            </span>
          </div>
        </div>

        {/* Program Information */}
        <div
          className={`lg:col-span-8 space-y-3.5 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#264A5C]/80 mb-1">
              {program.category}
            </p>
            <h3 className="text-xl sm:text-2xl font-black text-[#264A5C] tracking-tight">
              {program.title}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-[#1e3b4a] leading-relaxed">
            {program.description}
          </p>

          {/* Key Features */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {program.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-[#264A5C] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#1e3b4a] leading-snug">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          {/* Duration | Price | Schedule */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-[#264A5C]/20">
            <div className="flex items-start gap-2.5">
              <Clock
                className="h-5 w-5 text-[#264A5C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75">
                  DURATION
                </div>
                <div className="mt-0.5 text-sm sm:text-base font-bold text-[#264A5C] leading-snug">
                  {program.duration}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Tag
                className="h-5 w-5 text-[#264A5C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75">
                  PRICING
                </div>
                <div className="mt-0.5 text-sm sm:text-base font-black text-[#264A5C] leading-snug">
                  {program.pricing}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar
                className="h-5 w-5 text-[#264A5C] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#264A5C]/75">
                  SCHEDULE
                </div>
                <div className="mt-0.5 text-sm sm:text-base font-bold text-[#264A5C] leading-snug">
                  {program.schedule}
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Enquiry & WhatsApp Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onEnquireClick?.(program.title)}
              className="group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-[#264A5C]/50 bg-transparent px-5 py-3 text-sm font-bold text-[#264A5C] transition-all duration-200 hover:bg-[#264A5C]/10 hover:border-[#264A5C] active:scale-[0.98] active:bg-[#264A5C]/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C]"
            >
              <span>Enquire About Program</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => onWhatsAppClick?.(program.title)}
              className="group/wa inline-flex items-center justify-center gap-2 rounded-xl border border-[#264A5C]/40 bg-transparent px-5 py-3 text-sm font-bold text-[#264A5C] transition-all duration-200 hover:bg-[#A3D1E8]/35 hover:border-[#264A5C] active:scale-[0.98] active:bg-[#A3D1E8]/50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C]"
            >
              <MessageCircle
                className="h-4 w-4 transition-transform duration-200 group-hover/wa:scale-110"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({
  selectedCategory,
  onCategoryChange,
  onEnquireClick,
  onWhatsAppClick,
}) => {
  const [internalCategory, setInternalCategory] =
    useState<ProgramCategory>('All Programs');

  const activeCategory = selectedCategory ?? internalCategory;
  const setActiveCategory = (cat: ProgramCategory) => {
    setInternalCategory(cat);
    onCategoryChange?.(cat);
  };

  const filteredPrograms =
    activeCategory === 'All Programs'
      ? SWIMORA_PROGRAMS
      : SWIMORA_PROGRAMS.filter((p) => p.filterCategory === activeCategory);

  return (
    <section
      id="programs"
      className="relative scroll-mt-20 overflow-hidden bg-[#CCE4DC] py-14 sm:py-16 lg:py-20 text-[#264A5C]"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-5 sm:mb-6">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="h-[2px] w-8 bg-[#264A5C] rounded-full" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#264A5C]">
              SWIMORA CURRICULUM
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#264A5C] mb-2">
            Structured Aquatic Programs
          </h2>
          <p className="text-sm sm:text-base text-[#1e3b4a] leading-relaxed">
            Four specialized pathways designed for every age, ability, and
            aquatic goal—taught in temperature-controlled Olympic and
            hydrotherapy basins.
          </p>
        </div>

        {/* Five Transparent Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter swimming programs by category"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-6 sm:mb-8"
        >
          {PROGRAM_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold backdrop-blur-sm transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C] ${
                  isSelected
                    ? 'border-[#264A5C] bg-[#264A5C]/15 text-[#264A5C]'
                    : 'border-[#264A5C]/30 bg-transparent text-[#264A5C]/80 hover:border-[#264A5C]/65 hover:bg-white/40 hover:text-[#264A5C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Filtered Horizontal Program Showcases */}
        <div className="space-y-6 sm:space-y-7">
          {filteredPrograms.map((program, index) => (
            <ProgramShowcaseCard
              key={program.id}
              program={program}
              index={index}
              onEnquireClick={onEnquireClick}
              onWhatsAppClick={onWhatsAppClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
