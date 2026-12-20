import { useState, useRef, useEffect, useCallback } from 'react';

export type SwimDirection = 'right' | 'left';

export interface DolphinState {
  x: number;
  y: number;
  tilt: number;
  direction: SwimDirection;
  isVisible: boolean;
}

const JUMP_DURATION_MS = 820;
const TARGET_JUMP_HEIGHT_PX = 50;

// C-infinity smooth sine ease-in-out: gentle takeoff, continuous glide through apex, soft landing
function easeSineInOut(t: number): number {
  return 0.5 - 0.5 * Math.cos(Math.PI * t);
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return u * u * (3 - 2 * u);
}

export function useBidirectionalDolphin<
  TItem extends HTMLElement = HTMLElement,
  TContainer extends HTMLElement = HTMLDivElement,
>(activeKey: string, _extraDeps: readonly unknown[] = []) {
  const [state, setState] = useState<DolphinState>({
    x: 0,
    y: 0,
    tilt: 0,
    direction: 'right',
    isVisible: false,
  });

  const containerRef = useRef<TContainer | null>(null);
  const itemRefs = useRef<Record<string, TItem | null>>({});
  const xTransformRef = useRef<HTMLDivElement | null>(null);
  const yTransformRef = useRef<HTMLImageElement | null>(null);
  const currentXRef = useRef<number | null>(null);
  const currentYRef = useRef<number>(0);
  const currentTiltRef = useRef<number>(0);
  const isJumpingRef = useRef<boolean>(false);
  const activeKeyRef = useRef<string>(activeKey);
  const animFrameRef = useRef<number | null>(null);

  activeKeyRef.current = activeKey;

  const getItemCenterX = useCallback((key: string): number | null => {
    const el = itemRefs.current[key];
    const container = containerRef.current;
    if (!el || !container) return null;

    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    return elRect.left - containerRect.left + elRect.width / 2;
  }, []);

  const cancelAnimation = useCallback(() => {
    if (animFrameRef.current !== null) {
      window.cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
  }, []);

  const getMaxSafeJumpHeight = useCallback((): number => {
    const container = containerRef.current;
    if (!container) return TARGET_JUMP_HEIGHT_PX;
    const rect = container.getBoundingClientRect();
    // Reserve ~32px for the dolphin height (28px) + top viewport breathing room (4px)
    const available = rect.bottom - 32;
    return Math.max(26, Math.min(TARGET_JUMP_HEIGHT_PX, available));
  }, []);

  // Imperative trigger: never cancelled by unrelated React state re-renders
  const triggerJump = useCallback(
    (targetKey?: string) => {
      const key = targetKey ?? activeKeyRef.current;
      const targetX = getItemCenterX(key);
      if (targetX === null) return;

      const startX = currentXRef.current ?? targetX;
      const wasMidAir = isJumpingRef.current;
      const startY = wasMidAir ? currentYRef.current : 0;
      const startTilt = wasMidAir ? currentTiltRef.current : 18;
      const direction: SwimDirection = targetX >= startX ? 'right' : 'left';
      const jumpHeight = getMaxSafeJumpHeight();

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        currentXRef.current = targetX;
        currentYRef.current = 0;
        currentTiltRef.current = 0;
        isJumpingRef.current = false;
        setState({
          x: targetX,
          y: 0,
          tilt: 0,
          direction,
          isVisible: false,
        });
        return;
      }

      cancelAnimation();
      isJumpingRef.current = true;
      const useDirectDom =
        xTransformRef.current !== null && yTransformRef.current !== null;

      // Only trigger React state update on jump start (or direction change), never per-frame when DOM refs are attached
      setState((prev) =>
        prev.isVisible && prev.direction === direction && useDirectDom
          ? prev
          : {
              x: startX,
              y: startY,
              tilt: startTilt,
              direction,
              isVisible: true,
            }
      );

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / JUMP_DURATION_MS, 1);
        const eased = easeSineInOut(t);

        const x = startX + (targetX - startX) * eased;
        const arcY = -Math.sin(t * Math.PI) * jumpHeight;
        // Positive at takeoff (nose up), 0 at apex, negative at landing (nose down)
        const arcTilt = Math.cos(t * Math.PI) * 18;

        let y = arcY;
        let tilt = arcTilt;
        if (wasMidAir) {
          const blend = smoothstep(0, 0.35, t);
          y = startY * (1 - blend) + arcY * blend;
          tilt = startTilt * (1 - blend) + arcTilt * blend;
        }

        currentXRef.current = x;
        currentYRef.current = y;
        currentTiltRef.current = tilt;

        if (xTransformRef.current && yTransformRef.current) {
          xTransformRef.current.style.transform = `translate3d(${x - 14}px, 0, 0)`;
          yTransformRef.current.style.transform = `translate3d(0, ${y}px, 0) rotate(${tilt}deg)`;
        } else {
          setState({
            x,
            y,
            tilt,
            direction,
            isVisible: t < 1,
          });
        }

        if (t < 1) {
          animFrameRef.current = window.requestAnimationFrame(step);
        } else {
          currentXRef.current = targetX;
          currentYRef.current = 0;
          currentTiltRef.current = 0;
          isJumpingRef.current = false;
          animFrameRef.current = null;
          setState((prev) => ({
            ...prev,
            x: targetX,
            y: 0,
            tilt: 0,
            direction,
            isVisible: false,
          }));
        }
      };

      animFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnimation, getItemCenterX, getMaxSafeJumpHeight]
  );

  // Record initial position on mount & handle resize
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const initialX = getItemCenterX(activeKeyRef.current);
      if (initialX !== null && currentXRef.current === null) {
        currentXRef.current = initialX;
      }
    });

    const handleResize = () => {
      const updatedX = getItemCenterX(activeKeyRef.current);
      if (updatedX !== null && animFrameRef.current === null) {
        currentXRef.current = updatedX;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      cancelAnimation();
    };
  }, [cancelAnimation, getItemCenterX]);

  const setItemRef = useCallback(
    (key: string) => (el: TItem | null) => {
      itemRefs.current[key] = el;
    },
    []
  );

  return {
    ...state,
    containerRef,
    xTransformRef,
    yTransformRef,
    setItemRef,
    triggerJump,
  };
}
