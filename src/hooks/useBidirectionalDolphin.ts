import { useState, useRef, useEffect, useCallback } from 'react';

export type SwimDirection = 'right' | 'left';

export interface DolphinState {
  x: number;
  y: number;
  tilt: number;
  direction: SwimDirection;
  isVisible: boolean;
}

const JUMP_DURATION_MS = 700;

function easeOutFluid(t: number): number {
  return 1 - Math.pow(1 - t, 3.2);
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
  const currentXRef = useRef<number | null>(null);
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

  // Imperative single-click trigger: never cancelled by unrelated React state re-renders
  const triggerJump = useCallback(
    (targetKey?: string) => {
      const key = targetKey ?? activeKeyRef.current;
      const targetX = getItemCenterX(key);
      if (targetX === null) return;

      const startX = currentXRef.current ?? targetX;
      const direction: SwimDirection = targetX >= startX ? 'right' : 'left';

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReducedMotion) {
        currentXRef.current = targetX;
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
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / JUMP_DURATION_MS, 1);
        const eased = easeOutFluid(t);

        const x = startX + (targetX - startX) * eased;
        const y = -Math.sin(t * Math.PI) * 34;
        const tilt = (0.5 - t) * -28;

        currentXRef.current = x;

        if (t < 1) {
          setState({
            x,
            y,
            tilt,
            direction,
            isVisible: true,
          });
          animFrameRef.current = window.requestAnimationFrame(step);
        } else {
          currentXRef.current = targetX;
          setState({
            x: targetX,
            y: 0,
            tilt: 0,
            direction,
            isVisible: false,
          });
          animFrameRef.current = null;
        }
      };

      animFrameRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnimation, getItemCenterX]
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
    setItemRef,
    triggerJump,
  };
}
