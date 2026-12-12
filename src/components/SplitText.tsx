import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

/**
 * Character-level reveal. The full text stays available to screen readers through aria-label,
 * while the animated characters are hidden from them. With `inView`, the reveal starts when the
 * whole line scrolls into view (observed on the wrapper, because each character is clipped).
 */
export default function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.028,
  hover = false,
  inView = false,
  colors,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  hover?: boolean;
  inView?: boolean;
  /** Optional colour stops; letters are tinted along the gradient. */
  colors?: string[];
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const show = !inView || seen;
  const words = text.split(" ");
  let i = 0;
  const total = text.replace(/ /g, "").length;

  return (
    <span ref={ref} aria-label={text} role="text" className={className}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {[...w].map((ch) => {
            const idx = i++;
            return (
              <span key={idx} className="clip-y inline-block align-bottom">
                <motion.span
                  className="inline-block origin-bottom-left"
                  style={colors ? { color: tint(colors, total > 1 ? idx / (total - 1) : 0) } : undefined}
                  initial={reduce ? false : { y: "110%", rotate: 6, opacity: 0 }}
                  animate={show ? { y: "0%", rotate: 0, opacity: 1 } : undefined}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay + idx * stagger }}
                  whileHover={hover && !reduce ? { y: "-12%", transition: { type: "spring", stiffness: 400, damping: 12 } } : undefined}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

function hex(c: string) {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
/** Colour at position t (0–1) along a list of hex stops. */
function tint(stops: string[], t: number) {
  if (stops.length === 1) return stops[0];
  const seg = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1)));
  const local = t * (stops.length - 1) - seg;
  const a = hex(stops[seg]);
  const b = hex(stops[seg + 1]);
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * local)).join(",")})`;
}
