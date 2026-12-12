import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";

/**
 * A grid of paper-coloured pixels that dissolves in random order when it scrolls into view,
 * used as the doorway into a pixel-art world. Set `cover` to run it the other way (pixels appear).
 */
export default function PixelWipe({ cols = 18, rows = 10, color = "#F9F3DB", trigger = "inView", cover = false, duration = 0.9 }: {
  cols?: number; rows?: number; color?: string; trigger?: "inView" | "mount"; cover?: boolean; duration?: number;
}) {
  const reduce = useReducedMotion();
  const delays = useMemo(
    () => Array.from({ length: cols * rows }, (_, i) => {
      const row = Math.floor(i / cols);
      // mostly top-to-bottom, with randomness so it feels hand-placed
      return (row / rows) * duration * 0.6 + Math.random() * duration * 0.4;
    }),
    [cols, rows, duration],
  );
  if (reduce) return null;
  const from = cover ? 0 : 1;
  const to = cover ? 1 : 0;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-20 grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)` }}>
      {delays.map((d, i) => (
        <motion.div
          key={i}
          style={{ background: color }}
          initial={{ opacity: from }}
          {...(trigger === "inView"
            ? { whileInView: { opacity: to }, viewport: { once: true, amount: 0.15 } }
            : { animate: { opacity: to } })}
          transition={{ duration: 0.01, delay: d }}
        />
      ))}
    </div>
  );
}
