import { motion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });
  return (
    <motion.div
      className="fixed left-0 top-0 z-[9990] h-[2px] w-full origin-left bg-primary"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
