import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import dolphineImg from '../assets/cute-dolphin-swimming-cartoon-vector-icon-illustration-animal-nature-icon-isolated-flat-vector_138676-14865-Photoroom.png';
import { useBidirectionalDolphin } from '../hooks/useBidirectionalDolphin';

export interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Membership', href: '#membership' },
  { label: 'Trainers & Facilities', href: '#trainers-facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export interface NavbarProps {
  activeSection?: string;
  onNavigate?: (label: string) => void;
  onEnquireClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = 'Home',
  onNavigate,
  onEnquireClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [underlineReplayKey, setUnderlineReplayKey] = useState(0);

  const { x, y, tilt, direction, isVisible, containerRef, setItemRef, triggerJump } =
    useBidirectionalDolphin<HTMLLIElement, HTMLDivElement>(activeSection, [
      mobileMenuOpen,
    ]);

  const handleLinkClick = (label: string) => {
    onNavigate?.(label);
    triggerJump(label);
    setUnderlineReplayKey((prev) => prev + 1);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        style={{
          backgroundColor: 'rgb(38 74 92 / 55%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
        className="mx-auto max-w-7xl rounded-2xl border border-[#A3D1E8]/30 shadow-[0_8px_28px_rgba(0,0,0,0.22)] transition-colors duration-300"
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 gap-3">
          {/* Swimora Text Brand */}
          <a
            href="#home"
            onClick={() => handleLinkClick('Home')}
            className="shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8] rounded-lg px-1 py-0.5"
          >
            <span className="text-xl sm:text-2xl font-black tracking-[0.08em] text-white transition-opacity duration-200 group-hover:opacity-90">
              SWIM<span className="text-[#A3D1E8]">ORA</span>
            </span>
          </a>

          {/* Desktop Navigation (7 exact items + Bidirectional Dolphin Track) */}
          <div ref={containerRef} className="hidden xl:block relative pb-3.5 pt-1">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.label;
                return (
                  <li key={item.label} ref={setItemRef(item.label)}>
                    <a
                      href={item.href}
                      onClick={() => handleLinkClick(item.label)}
                      className={`relative block px-3 py-1.5 text-sm font-semibold transition-colors duration-200 whitespace-nowrap ${
                        isActive
                          ? 'text-[#A3D1E8]'
                          : 'text-white/95 hover:text-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="relative inline-block pb-1">
                        {item.label}
                        {isActive && (
                          <span
                            key={`${item.label}-${underlineReplayKey}`}
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#A3D1E8] animate-underline-draw"
                          />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Dedicated Dolphin Track (visible only during point-to-point jump) */}
            {isVisible && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-3.5 overflow-visible"
              >
                <div
                  className="absolute bottom-0 flex items-center"
                  style={{
                    transform: `translateX(${x - 14}px)`,
                  }}
                >
                  <div className={direction === 'right' ? '-scale-x-100' : 'scale-x-100'}>
                    <img
                      src={dolphineImg}
                      alt=""
                      style={{
                        transform: `translateY(${y}px) rotate(${tilt}deg)`,
                      }}
                      className="h-7 w-auto object-contain select-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Action Button (Enquire Now only) */}
          <div className="hidden xl:flex items-center shrink-0">
            <button
              type="button"
              onClick={onEnquireClick}
              className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-[#bde0f2] px-4 py-2 text-sm font-bold text-[#264A5C] shadow-sm transition-all duration-200 hover:bg-[#CCE4DC] hover:scale-[1.02] cursor-pointer"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile / Tablet Hamburger Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={onEnquireClick}
              className="hidden sm:inline-flex items-center justify-center rounded-xl border border-white/30 bg-[#bde0f2] px-3.5 py-2 text-xs sm:text-sm font-bold text-[#264A5C] transition-colors hover:bg-[#CCE4DC] cursor-pointer"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 p-2 text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-menu"
            className="xl:hidden border-t border-white/15 px-4 pt-3 pb-4 space-y-1.5"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.label;
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => handleLinkClick(item.label)}
                      className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#A3D1E8] text-[#264A5C]'
                          : 'text-white/90 hover:bg-white/10 hover:text-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="pt-3 border-t border-white/15 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onEnquireClick?.();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-[#bde0f2] px-4 py-2.5 text-sm font-bold text-[#264A5C] transition-colors hover:bg-[#CCE4DC] cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
