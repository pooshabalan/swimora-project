import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TRAINER_PROFILES } from '../data/trainers';
import { CoachProfile } from './CoachProfile';
import { FacilitiesContent } from './FacilitiesContent';

export type TrainersTab = 'coaches' | 'facilities';

export interface TrainersFacilitiesSectionProps {
  onBookAssessment?: () => void;
}

export const TrainersFacilitiesSection: React.FC<
  TrainersFacilitiesSectionProps
> = ({ onBookAssessment }) => {
  const [activeTab, setActiveTab] = useState<TrainersTab>('coaches');
  const tabsRef = useRef<HTMLDivElement | null>(null);

  const handleTabChange = (tab: TrainersTab) => {
    setActiveTab(tab);
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const assessmentButton = (
    <button
      type="button"
      onClick={onBookAssessment}
      className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#264A5C] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-[#1d3a48] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#264A5C]"
    >
      <span>Book a Coach Assessment Session</span>
      <ArrowRight
        className="h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );

  return (
    <section
      id="trainers-facilities"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#e9f5f1] via-[#f2faf7] to-[#CCE4DC]/60 py-14 sm:py-16 lg:py-20 pb-20 text-[#264A5C]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-6">
          <div className="flex items-center gap-3 mb-2.5">
            <span className="h-[2px] w-8 bg-[#264A5C] rounded-full" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#264A5C]/85">
              Coaching &amp; Environment
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-[#264A5C] leading-[1.12] mb-3">
            <span className="block">World-Class Mentors.</span>
            <span className="block text-[#264A5C]/75">
              Pristine Aquatic Facilities.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#1e3b4a] leading-relaxed">
            Great swimming is born from knowledgeable coaching and an immaculate
            training environment. Meet our certified team and tour our
            natatorium amenities.
          </p>
        </div>

        {/* Minimal Editorial Category Tabs */}
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Trainers and Facilities"
          className="scroll-mt-24 flex flex-wrap items-center gap-6 sm:gap-8 border-b border-[#264A5C]/15 mb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'coaches'}
            onClick={() => handleTabChange('coaches')}
            className={`relative pb-3 text-sm sm:text-base font-extrabold transition-colors cursor-pointer ${
              activeTab === 'coaches'
                ? 'text-[#264A5C]'
                : 'text-[#264A5C]/60 hover:text-[#264A5C]'
            }`}
          >
            Aquatic Directors &amp; Coaches
            {activeTab === 'coaches' && (
              <motion.span
                layoutId="trainers-tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#264A5C]"
              />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'facilities'}
            onClick={() => handleTabChange('facilities')}
            className={`relative pb-3 text-sm sm:text-base font-extrabold transition-colors cursor-pointer ${
              activeTab === 'facilities'
                ? 'text-[#264A5C]'
                : 'text-[#264A5C]/60 hover:text-[#264A5C]'
            }`}
          >
            Natatorium Facilities &amp; Amenities
            {activeTab === 'facilities' && (
              <motion.span
                layoutId="trainers-tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#264A5C]"
              />
            )}
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'coaches' ? (
          <div>
            {TRAINER_PROFILES.map((trainer, index) => (
              <CoachProfile
                key={trainer.id}
                trainer={trainer}
                actionSlot={
                  index === TRAINER_PROFILES.length - 1
                    ? assessmentButton
                    : undefined
                }
              />
            ))}
          </div>
        ) : (
          <FacilitiesContent />
        )}
      </div>
    </section>
  );
};
