import React from 'react';

export interface AnimatedHeadingProps {
  text: string;
  accentWords?: readonly string[];
  accentClassName?: string;
  inView: boolean;
  as?: 'h2' | 'h3' | 'h4';
  className?: string;
  baseDelayMs?: number;
}

export const AnimatedHeading: React.FC<AnimatedHeadingProps> = ({
  text,
  accentWords = [],
  accentClassName = 'text-[#A3D1E8]',
  inView,
  as: Tag = 'h2',
  className = '',
  baseDelayMs = 0,
}) => {
  const words = text.split(' ');

  return (
    <Tag className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, '');
        const isAccent = accentWords.includes(cleanWord) || accentWords.includes(word);
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          >
            <span
              style={{ transitionDelay: `${baseDelayMs + index * 65}ms` }}
              className={`inline-block transition-all duration-600 ease-out ${
                inView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              } ${isAccent ? accentClassName : ''}`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};
