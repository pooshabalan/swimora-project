import React from 'react';
import { SWIMORA_FACILITIES } from '../data/facilities';
import { FacilityProfile } from './FacilityProfile';

export const FacilitiesContent: React.FC = () => {
  return (
    <div className="rounded-3xl bg-[#A9C2C3]/55 px-4 sm:px-8 py-4 sm:py-6 transition-colors duration-300">
      {SWIMORA_FACILITIES.map((facility, index) => (
        <FacilityProfile
          key={facility.id}
          facility={facility}
          index={index}
        />
      ))}
    </div>
  );
};
