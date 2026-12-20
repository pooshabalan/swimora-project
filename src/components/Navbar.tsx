import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import whiteLogo from '../assets/hero/white-logo.png';
import dolphineImg from '../assets/hero/cute-dolphin-swimming-cartoon-vector-icon-illustration-animal-nature-icon-isolated-flat-vector_138676-14865-Photoroom.png';
import {
  useBidirectionalDolphin,
  type SwimDirection,
} from '../hooks/useBidirectionalDolphin';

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
  isInHero?: boolean;
  onNavigate?: (label: string) => void;
  onEnquireClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = 'Home',
  isInHero = true,
  onNavigate,
  onEnquireClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [underlineReplayKey, setUnderlineReplayKey] = useState(0);
  const prevActiveSectionRef = useRef<string>(activeSection);

  // Compact mobile dolphin state (only updates visibility/direction, never per-frame)
  const [mobileDolphin, setMobileDolphin] = useState<{
    direction: SwimDirection;
    isVisible: boolean;
  }>({ direction: 'right', isVisible: false });
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileXRef = useRef<HTMLDivElement | null>(null);
  const mobileYRef = useRef<HTMLImageElement | null>(null);
  const mobilePosRef = useRef<{ x: number; y: number; tilt: number; isJumping: boolean }>({
    x: 8,
    y: 0,
    tilt: 0,
    isJumping: false,
  });
  const mobileAnimRef = useRef<number | null>(null);

  const {
    direction,
    isVisible,
    containerRef,
    xTransformRef,
    yTransformRef,
    setItemRef,
    triggerJump,
  } = useBidirectionalDolphin<HTMLLIElement, HTMLDivElement>(activeSection, [
    mobileMenuOpen,
  ]);

  const cancelMobileJump = useCallback(() => {
    if (mobileAnimRef.current !== null) {
      window.cancelAnimationFrame(mobileAnimRef.current);
      mobileAnimRef.current = null;
    }
  }, []);

  const triggerMobileJump = useCallback(
    (dir: SwimDirection) => {
      const track = mobileTrackRef.current;
      if (!track || track.clientWidth === 0) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      cancelMobileJump();
      const width = track.clientWidth;
      const wasMidAir = mobilePosRef.current.isJumping;
      const defaultStartX = dir === 'right' ? 8 : Math.max(8, width - 32);
      const startX = wasMidAir ? mobilePosRef.current.x : defaultStartX;
      const startY = wasMidAir ? mobilePosRef.current.y : 0;
      const startTilt = wasMidAir ? mobilePosRef.current.tilt : 18;
      const endX = dir === 'right' ? Math.max(8, width - 32) : 8;
      const startTime = performance.now();
      const duration = 820;

      mobilePosRef.current.isJumping = true;
      setMobileDolphin((prev) =>
        prev.isVisible && prev.direction === dir
          ? prev
          : { direction: dir, isVisible: true }
      );

      const step = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);
        const currX = startX + (endX - startX) * eased;
        const arcY = -Math.sin(t * Math.PI) * 26;
        const arcTilt = Math.cos(t * Math.PI) * 18;

        let currY = arcY;
        let currTilt = arcTilt;
        if (wasMidAir) {
          const u = Math.min(1, t / 0.35);
          const blend = u * u * (3 - 2 * u);
          currY = startY * (1 - blend) + arcY * blend;
          currTilt = startTilt * (1 - blend) + arcTilt * blend;
        }

        mobilePosRef.current.x = currX;
        mobilePosRef.current.y = currY;
        mobilePosRef.current.tilt = currTilt;

        if (mobileXRef.current && mobileYRef.current) {
          mobileXRef.current.style.transform = `translate3d(${currX}px, 0, 0)`;
          mobileYRef.current.style.transform = `translate3d(0, ${currY}px, 0) rotate(${currTilt}deg)`;
        }

        if (t < 1) {
          mobileAnimRef.current = window.requestAnimationFrame(step);
        } else {
          mobilePosRef.current = { x: endX, y: 0, tilt: 0, isJumping: false };
          mobileAnimRef.current = null;
          setMobileDolphin((prev) => ({ ...prev, isVisible: false }));
        }
      };

      mobileAnimRef.current = window.requestAnimationFrame(step);
    },
    [cancelMobileJump]
  );

  // Automatic scroll-spy triggered dolphin jump (only when activeSection actually changes)
  useEffect(() => {
    const prev = prevActiveSectionRef.current;
    if (activeSection === prev) return;

    const prevIndex = NAV_ITEMS.findIndex((item) => item.label === prev);
    const nextIndex = NAV_ITEMS.findIndex((item) => item.label === activeSection);
    const dir: SwimDirection =
      nextIndex >= 0 && prevIndex >= 0 && nextIndex < prevIndex
        ? 'left'
        : 'right';

    prevActiveSectionRef.current = activeSection;
    setUnderlineReplayKey((k) => k + 1);
    triggerJump(activeSection);
    triggerMobileJump(dir);
  }, [activeSection, triggerJump, triggerMobileJump]);

  useEffect(() => {
    return () => cancelMobileJump();
  }, [cancelMobileJump]);

  const handleLinkClick = (label: string) => {
    const prev = prevActiveSectionRef.current;
    const prevIndex = NAV_ITEMS.findIndex((item) => item.label === prev);
    const nextIndex = NAV_ITEMS.findIndex((item) => item.label === label);
    const dir: SwimDirection =
      nextIndex >= 0 && prevIndex >= 0 && nextIndex < prevIndex
        ? 'left'
        : 'right';

    prevActiveSectionRef.current = label;
    onNavigate?.(label);
    triggerJump(label);
    triggerMobileJump(dir);
    setUnderlineReplayKey((prevKey) => prevKey + 1);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        style={
          isInHero
            ? {
                backgroundColor: 'transparent',
                backdropFilter: 'none',
                WebkitBackdropFilter: 'none',
              }
            : {
                backgroundColor: 'rgb(38 74 92 / 55%)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
              }
        }
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-350 ease-out ${
          isInHero
            ? 'border-transparent shadow-none'
            : 'border-[#A3D1E8]/30 shadow-[0_8px_28px_rgba(0,0,0,0.22)]'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 gap-3">
          {/* Swimora Black Logo */}
          <a
            href="#home"
            onClick={() => handleLinkClick('Home')}
            className="shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D1E8] rounded-lg"
          >
            <img
              src={whiteLogo}
              alt="Swimora"
              className="h-9 sm:h-11 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
            />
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

            {/* Dedicated Dolphin Track (kept mounted for zero-rerender GPU transform updates) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-0.5 left-0 right-0 h-3.5 overflow-visible transition-opacity duration-100 ${
                isVisible ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}
            >
              <div
                ref={xTransformRef}
                className="absolute bottom-0 flex items-center will-change-transform"
              >
                <div className={direction === 'right' ? '-scale-x-100' : 'scale-x-100'}>
                  <img
                    ref={yTransformRef}
                    src={dolphineImg}
                    alt=""
                    className="h-7 w-auto object-contain select-none will-change-transform drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                  />
                </div>
              </div>
            </div>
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

          {/* Mobile / Tablet Compact Dolphin Track in Open Center Space */}
          <div
            ref={mobileTrackRef}
            aria-hidden="true"
            className="xl:hidden pointer-events-none relative flex-1 h-8 mx-1 overflow-visible"
          >
            <div
              ref={mobileXRef}
              className={`absolute bottom-0 flex items-center will-change-transform transition-opacity duration-100 ${
                mobileDolphin.isVisible
                  ? 'opacity-100 visible'
                  : 'opacity-0 invisible'
              }`}
            >
              <div
                className={
                  mobileDolphin.direction === 'right'
                    ? '-scale-x-100'
                    : 'scale-x-100'
                }
              >
                <img
                  ref={mobileYRef}
                  src={dolphineImg}
                  alt=""
                  className="h-6 w-auto object-contain select-none will-change-transform drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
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
              className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-[#264A5C]/45 p-2 text-white transition-colors hover:bg-[#264A5C]/65 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Menu (readable even when Navbar is transparent over Hero) */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-menu"
            className={`xl:hidden px-4 pt-3 pb-4 space-y-1.5 ${
              isInHero
                ? 'mt-2 rounded-2xl border border-[#A3D1E8]/30 bg-[#264A5C]/90 backdrop-blur-md shadow-lg'
                : 'border-t border-white/15'
            }`}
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
