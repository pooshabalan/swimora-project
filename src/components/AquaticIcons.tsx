import React from 'react';

export interface AquaticIconProps {
  className?: string;
  animate?: boolean;
}

export const FreestyleSwimmerIcon: React.FC<AquaticIconProps> = ({
  className = 'w-8 h-8',
  animate = false,
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Water ripples */}
    <path
      d="M4 28C7.5 25.5 11 25.5 14.5 28C18 30.5 21.5 30.5 25 28C28.5 25.5 32 25.5 36 28"
      stroke="#A3D1E8"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path
      d="M7 33C10 31.2 13 31.2 16 33C19 34.8 22 34.8 25 33C28 31.2 31 31.2 34 33"
      stroke="#CCE4DC"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.8"
    />
    {/* Swimmer head */}
    <circle cx="28" cy="14" r="3" stroke="#CCE4DC" strokeWidth="1.75" />
    {/* Streamlined torso & kick */}
    <path
      d="M8 22L23 18.5L26 21"
      stroke="#A3D1E8"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Freestyle arm stroke */}
    <path
      d="M21 19C22.5 13 26.5 9.5 31.5 10.5"
      stroke="#CCE4DC"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={`origin-[21px_19px] transition-transform duration-700 ease-out ${
        animate ? 'rotate-0 opacity-100' : '-rotate-12 opacity-0'
      }`}
    />
  </svg>
);

export const RescueBuoyIcon: React.FC<AquaticIconProps> = ({
  className = 'w-8 h-8',
  animate = false,
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <g
      className={`origin-center transition-all duration-700 ease-out ${
        animate ? 'rotate-0 scale-100 opacity-100' : '-rotate-12 scale-90 opacity-0'
      }`}
    >
      {/* Outer life ring */}
      <circle cx="20" cy="19" r="11" stroke="#A3D1E8" strokeWidth="1.75" />
      {/* Inner ring */}
      <circle cx="20" cy="19" r="5" stroke="#CCE4DC" strokeWidth="1.75" />
      {/* Four rescue straps */}
      <path d="M20 8V14" stroke="#CCE4DC" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M20 24V30" stroke="#CCE4DC" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M9 19H15" stroke="#CCE4DC" strokeWidth="1.75" strokeLinecap="round" />
      <path d="M25 19H31" stroke="#CCE4DC" strokeWidth="1.75" strokeLinecap="round" />
    </g>
    {/* Subtle water line */}
    <path
      d="M6 34C10 32 14 32 18 34C22 36 26 36 30 34C32 33 34 33 35 33.5"
      stroke="#A3D1E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.75"
    />
  </svg>
);

export const ProgressionSwimmerIcon: React.FC<AquaticIconProps> = ({
  className = 'w-8 h-8',
  animate = false,
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Pool lane lines */}
    <path
      d="M5 11H35"
      stroke="#A3D1E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    <path
      d="M5 29H35"
      stroke="#A3D1E8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeDasharray="3 3"
      opacity="0.7"
    />
    {/* Forward-moving swimmer */}
    <g
      className={`transition-all duration-700 ease-out ${
        animate ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
      }`}
    >
      <circle cx="26" cy="18" r="2.6" stroke="#CCE4DC" strokeWidth="1.75" />
      <path
        d="M10 21.5L22 20L28 18.5"
        stroke="#A3D1E8"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M18 20.5L23 15.5"
        stroke="#CCE4DC"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Progression chevron */}
      <path
        d="M31 17L34.5 20L31 23"
        stroke="#CCE4DC"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

export const WaterPurificationIcon: React.FC<AquaticIconProps> = ({
  className = 'w-8 h-8',
  animate = false,
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    {/* Central pure water droplet */}
    <path
      d="M20 6C20 6 12 15.5 12 21.5C12 25.9 15.6 29.5 20 29.5C24.4 29.5 28 25.9 28 21.5C28 15.5 20 6 20 6Z"
      stroke="#A3D1E8"
      strokeWidth="1.75"
      strokeLinejoin="round"
      className={`origin-center transition-all duration-700 ease-out ${
        animate ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-1.5 scale-95 opacity-0'
      }`}
    />
    {/* Inner purity sparkle/highlight */}
    <path
      d="M17.5 19.5C17.5 17.5 19 15.5 20 14"
      stroke="#CCE4DC"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Clean-water filtration waves */}
    <path
      d="M6 34C9.5 32 13 32 16.5 34C20 36 23.5 36 27 34C30.5 32 33 32 35 33"
      stroke="#CCE4DC"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);
