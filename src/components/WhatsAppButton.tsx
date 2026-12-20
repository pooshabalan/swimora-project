import React from 'react';

export interface WhatsAppButtonProps {
  onClick?: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ onClick }) => {
  return (
    <div className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] right-4 sm:right-5 z-40 group">
      {/* Hover & Keyboard-Focus Tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-lg bg-[#264A5C] border border-[#A3D1E8]/40 px-3 py-1.5 text-xs font-bold text-white shadow-md opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
      >
        Enquire on WhatsApp
      </span>

      <div className="relative flex items-center justify-center">
        {/* Two Concentric Expanding Light-Green Pulse Rings */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full animate-whatsapp-pulse-1"
          style={{ backgroundColor: 'rgba(37, 211, 102, 0.25)' }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full animate-whatsapp-pulse-2"
          style={{ backgroundColor: 'rgba(37, 211, 102, 0.25)' }}
        />

        {/* Main Circular WhatsApp Button */}
        <button
          type="button"
          onClick={onClick}
          aria-label="Enquire on WhatsApp"
          className="relative z-10 inline-flex h-12 w-12 sm:h-[58px] sm:w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_22px_rgba(37,211,102,0.45)] animate-whatsapp-breathe transition-all duration-200 hover:bg-[#1DB954] hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/60"
        >
          {/* Official White WhatsApp Logo SVG */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
            className="h-7 w-7 sm:h-8 sm:w-8"
          >
            <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.256.59 4.46 1.71 6.404L3.1 28.9l6.652-1.744A12.74 12.74 0 0 0 16.004 28.8C23.066 28.8 28.8 23.062 28.8 16S23.066 3.2 16.004 3.2Zm0 23.386a10.55 10.55 0 0 1-5.38-1.474l-.386-.23-3.948 1.036 1.054-3.848-.25-.398A10.554 10.554 0 0 1 5.414 16c0-5.84 4.75-10.59 10.59-10.59 5.84 0 10.59 4.75 10.59 10.59 0 5.84-4.75 10.586-10.59 10.586Zm5.808-7.93c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.24-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.584-1.886-1.77-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546-.186-.01-.398-.01-.61-.01-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.078 1.3 3.29.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.884-.77 2.15-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};
