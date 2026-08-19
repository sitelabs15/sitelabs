import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger, gsap, prefersReducedMotion } from "@/lib/motion-system";

export function SmoothScroll() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerFunction = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFunction);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger when fonts and layout settle
    if (document.fonts) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    const onWindowLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", onWindowLoad);

    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, { offset: -90 });
      }
    }
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("load", onWindowLoad);
      gsap.ticker.remove(tickerFunction);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
