import React from 'react';

interface ContactBubble {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  isMint: boolean;
}

const CONTACT_BUBBLES: readonly ContactBubble[] = [
  { id: 1, left: '4%', bottom: '8%', size: 48, duration: '9s', delay: '0s', isMint: false },
  { id: 2, left: '11%', bottom: '24%', size: 78, duration: '12s', delay: '1.2s', isMint: true },
  { id: 3, left: '18%', bottom: '12%', size: 32, duration: '7.5s', delay: '2.1s', isMint: false },
  { id: 4, left: '26%', bottom: '32%', size: 64, duration: '10.5s', delay: '0.6s', isMint: false },
  { id: 5, left: '34%', bottom: '6%', size: 92, duration: '13s', delay: '1.8s', isMint: true },
  { id: 6, left: '42%', bottom: '20%', size: 38, duration: '8.2s', delay: '3.0s', isMint: false },
  { id: 7, left: '50%', bottom: '10%', size: 54, duration: '9.8s', delay: '0.9s', isMint: true },
  { id: 8, left: '58%', bottom: '28%', size: 84, duration: '11.5s', delay: '2.4s', isMint: false },
  { id: 9, left: '66%', bottom: '14%', size: 28, duration: '7.2s', delay: '1.4s', isMint: true },
  { id: 10, left: '74%', bottom: '22%', size: 70, duration: '10.8s', delay: '0.4s', isMint: false },
  { id: 11, left: '81%', bottom: '8%', size: 44, duration: '8.8s', delay: '2.7s', isMint: true },
  { id: 12, left: '88%', bottom: '26%', size: 96, duration: '13.5s', delay: '1.1s', isMint: false },
  { id: 13, left: '93%', bottom: '12%', size: 36, duration: '7.8s', delay: '3.3s', isMint: true },
  { id: 14, left: '15%', bottom: '40%', size: 52, duration: '9.4s', delay: '2.0s', isMint: false },
  { id: 15, left: '46%', bottom: '36%', size: 60, duration: '10.2s', delay: '1.6s', isMint: true },
  { id: 16, left: '77%', bottom: '38%', size: 42, duration: '8.5s', delay: '0.7s', isMint: false },
];

export interface ContactBubbleBackgroundProps {
  isPaused?: boolean;
}

export const ContactBubbleBackground: React.FC<
  ContactBubbleBackgroundProps
> = ({ isPaused = false }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {CONTACT_BUBBLES.map((b) => (
        <span
          key={b.id}
          className={`absolute rounded-full border animate-bubble-float ${
            b.isMint ? 'border-[#CCE4DC]/45' : 'border-[#A3D1E8]/45'
          }`}
          style={{
            left: b.left,
            bottom: b.bottom,
            width: `clamp(24px, ${Math.round(b.size * 0.07)}vw, ${b.size}px)`,
            height: `clamp(24px, ${Math.round(b.size * 0.07)}vw, ${b.size}px)`,
            animationDuration: b.duration,
            animationDelay: b.delay,
            animationPlayState: isPaused ? 'paused' : 'running',
            background:
              'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.42) 0%, rgba(163,209,232,0.12) 40%, transparent 72%)',
            boxShadow: 'inset 0 -3px 8px rgba(163, 209, 232, 0.22)',
          }}
        />
      ))}
    </div>
  );
};
