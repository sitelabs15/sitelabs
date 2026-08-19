import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure GSAP plugins are only registered on client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Check if user prefers reduced motion */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Check if device supports fine hover/mouse */
export function isDesktopPointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Default cinematic animation tokens */
export const MOTION_DEFAULTS = {
  duration: 0.9,
  durationFast: 0.5,
  durationSlow: 1.2,
  ease: "power3.out",
  easeCinematic: "power4.out",
  easeSmooth: "power2.out",
  stagger: 0.08,
  scrollTriggerStart: "top 85%",
  scrollTriggerEnd: "bottom 20%",
};

/** Options for scroll reveal triggers */
export interface ScrollAnimationOptions {
  trigger?: Element | string;
  start?: string;
  end?: string;
  toggleActions?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  scrub?: boolean | number;
  once?: boolean;
}

/**
 * Creates a fade + vertical reveal animation
 */
export function createFadeIn(
  target: gsap.TweenTarget,
  options: ScrollAnimationOptions & { y?: number } = {}
) {
  if (prefersReducedMotion()) return null;

  const {
    trigger = target,
    start = MOTION_DEFAULTS.scrollTriggerStart,
    delay = 0,
    duration = MOTION_DEFAULTS.duration,
    ease = MOTION_DEFAULTS.ease,
    y = 36,
    once = true,
  } = options;

  return gsap.fromTo(
    target,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: trigger as gsap.DOMTarget,
        start,
        toggleActions: once ? "play none none none" : "play none none reverse",
      },
    }
  );
}

/**
 * Creates a blur-to-sharp reveal animation
 */
export function createBlurReveal(
  target: gsap.TweenTarget,
  options: ScrollAnimationOptions & { y?: number; blur?: number } = {}
) {
  if (prefersReducedMotion()) return null;

  const {
    trigger = target,
    start = MOTION_DEFAULTS.scrollTriggerStart,
    delay = 0,
    duration = MOTION_DEFAULTS.duration,
    ease = MOTION_DEFAULTS.easeCinematic,
    y = 28,
    blur = 12,
    once = true,
  } = options;

  return gsap.fromTo(
    target,
    { opacity: 0, y, filter: `blur(${blur}px)` },
    {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: trigger as gsap.DOMTarget,
        start,
        toggleActions: once ? "play none none none" : "play none none reverse",
      },
    }
  );
}

/**
 * Creates a staggered reveal for collections of elements (cards, lists, grid items)
 */
export function createStaggerReveal(
  targets: gsap.TweenTarget,
  options: ScrollAnimationOptions & { y?: number; stagger?: number; blur?: boolean } = {}
) {
  if (prefersReducedMotion()) return null;

  const {
    trigger,
    start = MOTION_DEFAULTS.scrollTriggerStart,
    delay = 0,
    duration = MOTION_DEFAULTS.duration,
    ease = MOTION_DEFAULTS.ease,
    y = 32,
    stagger = MOTION_DEFAULTS.stagger,
    blur = true,
    once = true,
  } = options;

  const fromVars: gsap.TweenVars = {
    opacity: 0,
    y,
  };

  if (blur) {
    fromVars.filter = "blur(8px)";
  }

  const toVars: gsap.TweenVars = {
    opacity: 1,
    y: 0,
    duration,
    delay,
    ease,
    stagger,
    scrollTrigger: {
      trigger: (trigger || targets) as gsap.DOMTarget,
      start,
      toggleActions: once ? "play none none none" : "play none none reverse",
    },
  };

  if (blur) {
    toVars.filter = "blur(0px)";
  }

  return gsap.fromTo(targets, fromVars, toVars);
}

/**
 * Creates a cinematic clip-path reveal (e.g. for hero images, headers)
 */
export function createClipReveal(
  target: gsap.TweenTarget,
  options: ScrollAnimationOptions & { direction?: "bottom" | "top" | "left" | "right" } = {}
) {
  if (prefersReducedMotion()) return null;

  const {
    trigger = target,
    start = MOTION_DEFAULTS.scrollTriggerStart,
    delay = 0,
    duration = MOTION_DEFAULTS.durationSlow,
    ease = MOTION_DEFAULTS.easeCinematic,
    direction = "bottom",
    once = true,
  } = options;

  const clipMap = {
    bottom: {
      from: "inset(100% 0% 0% 0%)",
      to: "inset(0% 0% 0% 0%)",
    },
    top: {
      from: "inset(0% 0% 100% 0%)",
      to: "inset(0% 0% 0% 0%)",
    },
    left: {
      from: "inset(0% 100% 0% 0%)",
      to: "inset(0% 0% 0% 0%)",
    },
    right: {
      from: "inset(0% 0% 0% 100%)",
      to: "inset(0% 0% 0% 0%)",
    },
  };

  return gsap.fromTo(
    target,
    { clipPath: clipMap[direction].from, opacity: 0.3 },
    {
      clipPath: clipMap[direction].to,
      opacity: 1,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: trigger as gsap.DOMTarget,
        start,
        toggleActions: once ? "play none none none" : "play none none reverse",
      },
    }
  );
}

/**
 * Creates smooth parallax movement tied to scroll
 */
export function createParallax(
  target: gsap.TweenTarget,
  options: {
    trigger?: Element | string;
    speed?: number;
    start?: string;
    end?: string;
  } = {}
) {
  if (prefersReducedMotion() || !isDesktopPointer()) return null;

  const {
    trigger = target,
    speed = 40,
    start = "top bottom",
    end = "bottom top",
  } = options;

  return gsap.fromTo(
    target,
    { y: -speed },
    {
      y: speed,
      ease: "none",
      scrollTrigger: {
        trigger: trigger as gsap.DOMTarget,
        start,
        end,
        scrub: 0.6,
      },
    }
  );
}

/**
 * Animate a counter value smoothly
 */
export function createNumberCounter(
  targetElement: HTMLElement,
  endValue: number,
  options: {
    startValue?: number;
    prefix?: string;
    suffix?: string;
    duration?: number;
    trigger?: Element | string;
  } = {}
) {
  const {
    startValue = 0,
    prefix = "",
    suffix = "",
    duration = 1.6,
    trigger = targetElement,
  } = options;

  const obj = { value: startValue };

  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: "power2.out",
    scrollTrigger: {
      trigger: trigger as gsap.DOMTarget,
      start: "top 88%",
      once: true,
    },
    onUpdate: () => {
      targetElement.textContent = `${prefix}${Math.round(obj.value)}${suffix}`;
    },
  });
}

export { gsap, ScrollTrigger };
