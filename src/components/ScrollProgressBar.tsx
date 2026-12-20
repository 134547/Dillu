import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Razor-thin emerald scroll progress indicator pinned to the top edge of the viewport.
 * Animates scaleX on the GPU compositor with zero layout thrash.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#059669] via-[#34D399] to-[#A7F3D0] shadow-[0_0_12px_rgba(52,211,153,0.75)]"
    />
  );
}
