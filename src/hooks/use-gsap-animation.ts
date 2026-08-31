import { useEffect, useRef, type DependencyList } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion-system";

/**
 * React hook to execute GSAP animations inside an isolated gsap.context()
 * Automatically cleans up all ScrollTrigger and tween instances when unmounted.
 */
export function useGSAPAnimation(
  callback: (context: gsap.Context) => void,
  dependencies: DependencyList = [],
  scopeRef?: React.RefObject<HTMLElement | null>,
) {
  const scope = useRef<HTMLDivElement>(null);
  const targetScope = scopeRef || scope;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      callback(ctx);
    }, targetScope.current || undefined);

    return () => {
      ctx.revert();
    };
  }, dependencies);

  return targetScope;
}

/**
 * Reusable hook for smooth Lenis + ScrollTrigger synchronization
 */
export function syncLenisWithScrollTrigger(lenisInstance: {
  on: (event: string, handler: (e: unknown) => void) => void;
}) {
  if (typeof window === "undefined" || !lenisInstance) return;

  lenisInstance.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    // Keep GSAP and Lenis perfectly in sync
    ScrollTrigger.update();
  });

  gsap.ticker.lagSmoothing(0);
}
