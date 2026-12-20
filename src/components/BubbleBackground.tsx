import React from 'react';

export interface CursorBubble {
  id: number;
  x: number;
  y: number;
  size: number;
  isMint: boolean;
}

interface AmbientBubble {
  id: number;
  left: string;
  bottom: string;
  size: number;
  duration: string;
  delay: string;
  isMint: boolean;
}

const AMBIENT_BUBBLES: readonly AmbientBubble[] = [
  { id: 1, left: '6%', bottom: '10%', size: 46, duration: '12s', delay: '0s', isMint: false },
  { id: 2, left: '20%', bottom: '26%', size: 32, duration: '9.5s', delay: '1.8s', isMint: true },
  { id: 3, left: '40%', bottom: '8%', size: 54, duration: '14s', delay: '0.8s', isMint: false },
  { id: 4, left: '62%', bottom: '18%', size: 38, duration: '10.5s', delay: '3s', isMint: true },
  { id: 5, left: '80%', bottom: '12%', size: 48, duration: '13s', delay: '1.2s', isMint: false },
];

export interface BubbleBackgroundProps {
  cursorBubbles: readonly CursorBubble[];
}

export const BubbleBackground: React.FC<BubbleBackgroundProps> = ({
  cursorBubbles,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {/* Ambient Floating Bubbles */}
      {AMBIENT_BUBBLES.map((b) => (
        <span
          key={b.id}
          className={`absolute rounded-full animate-bubble-float border ${
            b.isMint ? 'border-[#CCE4DC]/55' : 'border-[#A3D1E8]/55'
          }`}
          style={{
            left: b.left,
            bottom: b.bottom,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animationDuration: b.duration,
            animationDelay: b.delay,
            background:
              'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 28%, transparent 58%)',
            boxShadow: 'inset 0 -3px 8px rgba(163, 209, 232, 0.25)',
          }}
        />
      ))}

      {/* Crystal Pools-Style Cursor-Following Bubbles (transparent centre, pale-blue rim, upper-left & lower-edge reflections) */}
      {cursorBubbles.map((b) => (
        <span
          key={b.id}
          className={`absolute rounded-full animate-cursor-bubble border ${
            b.isMint ? 'border-[#CCE4DC]/75' : 'border-[#A3D1E8]/75'
          }`}
          style={{
            left: `${b.x}px`,
            top: `${b.y}px`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            background:
              'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.12) 26%, transparent 56%)',
            boxShadow: 'inset 0 -4px 10px rgba(163, 209, 232, 0.32)',
          }}
        />
      ))}
    </div>
  );
};
