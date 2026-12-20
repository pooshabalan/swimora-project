import React from 'react';

export interface GalleryWaveBackgroundProps {
  isPaused?: boolean;
}

export const GalleryWaveBackground: React.FC<GalleryWaveBackgroundProps> = ({
  isPaused = false,
}) => {
  const playState: React.CSSProperties = {
    animationPlayState: isPaused ? 'paused' : 'running',
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#A3D1E8] via-[#BCE0EE] to-[#D7EDF5]"
    >
      {/* Top Flowing Wave Pair (2 layers + surface highlight) */}
      <div
        style={playState}
        className="absolute inset-x-0 top-0 h-52 sm:h-64 overflow-hidden animate-wave-bob"
      >
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute top-0 left-0 w-[200%] h-full animate-wave-slow text-[#CCE4DC]/75"
        >
          <path
            d="M0,52 C240,108 480,6 720,52 C960,98 1200,6 1440,52 L1440,0 L0,0 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute top-0 left-0 w-[200%] h-full animate-wave-medium text-[#79B9D5]/45"
        >
          <path
            d="M0,74 C200,20 440,116 720,70 C1000,24 1240,116 1440,74 L1440,0 L0,0 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute top-0 left-0 w-[200%] h-full animate-wave-fast text-white/40"
        >
          <path
            d="M0,74 C200,20 440,116 720,70 C1000,24 1240,116 1440,74"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
        </svg>
      </div>

      {/* Mid-Section Flowing Water Waves (2 layers + caustic ripple) */}
      <div
        style={{ ...playState, animationDelay: '1.5s' }}
        className="absolute inset-x-0 top-[34%] h-56 overflow-hidden animate-wave-bob"
      >
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute top-0 left-0 w-[200%] h-full animate-wave-medium text-[#79B9D5]/40"
        >
          <path
            d="M0,68 C240,18 480,118 720,68 C960,18 1200,118 1440,68 L1440,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute top-0 left-0 w-[200%] h-full animate-wave-fast text-[#CCE4DC]/55"
        >
          <path
            d="M0,88 C220,42 460,124 720,84 C980,44 1220,124 1440,88 L1440,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Bottom Flowing Wave Pair (2 layers + surface highlight) */}
      <div
        style={{ ...playState, animationDelay: '3s' }}
        className="absolute inset-x-0 bottom-0 h-52 sm:h-64 overflow-hidden animate-wave-bob"
      >
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-slow text-[#79B9D5]/50"
        >
          <path
            d="M0,56 C240,8 480,108 720,60 C960,12 1200,108 1440,56 L1440,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          style={playState}
          className="absolute bottom-0 left-0 w-[200%] h-full animate-wave-fast text-[#CCE4DC]/65"
        >
          <path
            d="M0,80 C220,118 460,32 720,76 C980,120 1220,32 1440,80 L1440,140 L0,140 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
};
