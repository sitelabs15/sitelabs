import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * SiteLabs laboratory isotype rebuilt as inline SVG so bubbles and the
 * liquid can be animated. Three bubbles fall/float above a liquid wave.
 */
export function LabMark({
  className,
  animated = true,
  hoverPlay = false,
}: {
  className?: string;
  animated?: boolean;
  hoverPlay?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = animated && !reduce;

  const bubble = (delay: number): Record<string, unknown> =>
    play
      ? {
          animate: { y: [0, -4, 0] },
          transition: {
            duration: 3 + delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        }
      : {};

  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={cn("select-none", className)}
      whileHover={hoverPlay && play ? "hover" : undefined}
      aria-hidden
    >
      <motion.circle
        cx="100"
        cy="30"
        r="12"
        fill="#FF7A00"
        {...(bubble(0) as Record<string, never>)}
      />
      <motion.circle
        cx="88"
        cy="72"
        r="16"
        fill="#FF7A00"
        {...(bubble(0.4) as Record<string, never>)}
      />
      <motion.circle
        cx="104"
        cy="118"
        r="19"
        fill="#FF7A00"
        {...(bubble(0.8) as Record<string, never>)}
      />
      <motion.path
        d="M40 150 C 62 132, 92 148, 116 132 C 140 118, 160 128, 170 138 C 168 176, 138 196, 104 196 C 68 196, 42 176, 40 150 Z"
        fill="#FF7A00"
        variants={{ hover: { y: [-1, 2, -1], transition: { duration: 1.2, repeat: Infinity } } }}
      />
    </motion.svg>
  );
}
