import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Fades and lifts content into view once. */
export default function Reveal({ children, delay = 0, y = 40, className = "", as = "div" }: {
  children: ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const C = motion[as];
  return (
    <C
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </C>
  );
}
