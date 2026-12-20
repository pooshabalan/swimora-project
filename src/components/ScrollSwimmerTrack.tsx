import React, { useEffect, useRef } from 'react';
import { DotLottie } from '@lottiefiles/dotlottie-web';
import swimmerLottieUrl from '../assets/Olympics_ Swimming animation_Tokyo 2021.lottie?url';

export const ScrollSwimmerTrack: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const swimmerRef = useRef<HTMLDivElement | null>(null);
  const facingRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const lastScrollYRef = useRef<number>(0);
  const absDistanceRef = useRef<number>(0);
  const facingDirRef = useRef<1 | -1>(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!canvasRef.current) return;

    const dotLottie = new DotLottie({
      canvas: canvasRef.current,
      src: swimmerLottieUrl,
      autoplay: false,
      loop: false,
    });

    lastScrollYRef.current = window.scrollY;

    const updateOnScroll = () => {
      rafRef.current = null;
      const track = trackRef.current;
      const swimmer = swimmerRef.current;
      const facing = facingRef.current;
      if (!track || !swimmer || !facing) return;

      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollYRef.current;
      lastScrollYRef.current = currentScrollY;

      // 1. Horizontal position from total page scroll progress
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(Math.max(currentScrollY / docHeight, 0), 1) : 0;

      const trackWidth = track.clientWidth;
      const swimmerWidth = swimmer.clientWidth || 112;
      const rightClearance = window.innerWidth >= 640 ? 92 : 76;
      const maxTravel = Math.max(trackWidth - swimmerWidth - rightClearance, 0);

      swimmer.style.transform = `translate3d(${progress * maxTravel}px, 0, 0)`;

      // 2. Facing direction from sign of scroll movement (inner wrapper)
      if (Math.abs(deltaY) > 0.5) {
        facingDirRef.current = deltaY > 0 ? 1 : -1;
        facing.style.transform = `scaleX(${facingDirRef.current})`;
      }

      // 3. Stroke frames from absolute distance travelled (never rewinds on upward scroll; holds when stopped)
      if (!prefersReduced && Math.abs(deltaY) > 0) {
        absDistanceRef.current += Math.abs(deltaY);
      }
      if (dotLottie.isLoaded && dotLottie.totalFrames > 0) {
        const frame =
          (absDistanceRef.current * 0.12) % Math.max(dotLottie.totalFrames, 1);
        dotLottie.setFrame(frame);
      }
    };

    const handleScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateOnScroll);
      }
    };

    dotLottie.addEventListener('load', updateOnScroll);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateOnScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      dotLottie.destroy();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30"
    >
      {/* Static 2px Horizontal Line anchored to bottom pixel of viewport */}
      <div
        ref={trackRef}
        className="relative w-full h-[2px] bg-gradient-to-r from-[#A3D1E8]/40 via-[#A3D1E8]/80 to-[#CCE4DC]/40"
      >
        {/* Swimmer shifted lower toward the viewport bottom edge to clear content */}
        <div
          ref={swimmerRef}
          className="absolute bottom-[-26px] sm:bottom-[-34px] left-0 w-20 h-20 sm:w-28 sm:h-28 will-change-transform"
          style={{ transform: 'translate3d(0px, 0, 0)' }}
        >
          {/* Inner facing-direction wrapper */}
          <div
            ref={facingRef}
            className="w-full h-full transition-transform duration-150"
          >
            {/* Inner scale wrapper trims Lottie transparent padding */}
            <div className="w-full h-full scale-[1.12] origin-bottom">
              <canvas
                ref={canvasRef}
                width={112}
                height={112}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
