import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { Shot } from "../data/projects";

/**
 * Large screenshot preview. The image drifts with the pointer, scales up on hover,
 * and each new screenshot enters with a clip-path wipe.
 */
export default function PreviewFrame({
  shots, index, href, variant, cursorLabel, external = false,
}: {
  shots: Shot[]; index: number; href: string; variant: "derm" | "pixel" | "lab"; cursorLabel: string; external?: boolean;
}) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 20 });
  const sy = useSpring(py, { stiffness: 90, damping: 20 });
  const ix = useTransform(sx, (v) => v * -18);
  const iy = useTransform(sy, (v) => v * -18);
  const rx = useTransform(sy, (v) => v * -3);
  const ry = useTransform(sx, (v) => v * 3);
  const shot = shots[index];

  const frame =
    variant === "derm"
      ? "rounded-[18px] bg-white shadow-[0_40px_80px_-40px_rgba(32,33,31,.35)] ring-1 ring-black/5"
      : variant === "lab"
        ? "bg-labsheet ring-1 ring-labink/25 shadow-[14px_14px_0_-1px_#c5d45a,14px_14px_0_0_#242820]"
        : "bg-night shadow-[8px_8px_0_#000,0_0_0_4px_#f3e2b3]";

  return (
    <motion.a
      href={href}
      data-cursor={variant === "pixel" ? "pixel" : "view"}
      data-cursor-label={cursorLabel}
      aria-label={external ? `Play it live (opens in a new tab) — ${shot.caption}` : `Open the case study — ${shot.caption}`}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
      className={`group relative block overflow-hidden ${frame}`}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1400 }}
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => { setHover(false); px.set(0); py.set(0); }}
    >
      {variant === "derm" ? (
        <div className="flex items-center gap-1.5 border-b border-black/5 px-4 py-3">
          <i className="h-2.5 w-2.5 rounded-full bg-[#e6c2bb]" /><i className="h-2.5 w-2.5 rounded-full bg-[#e6d4a8]" /><i className="h-2.5 w-2.5 rounded-full bg-[#c8d4ca]" />
          <span className="ml-4 font-mono text-[10px] text-mute">localhost · dermassistant</span>
        </div>
      ) : variant === "lab" ? (
        <div className="flex items-center justify-between border-b border-labink/25 px-4 py-2.5 font-labmono text-[10px] uppercase tracking-wider text-labink">
          <span>LastlyLab · journal</span><span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-acid" />ML engine live</span>
        </div>
      ) : (
        <div className="flex items-center justify-between border-b-4 border-parch bg-night-2 px-3 py-2 font-pixel text-[8px] text-parch">
          <span>BitLore</span><span className="text-[#d9434b]">♥♥♥♥♥</span>
        </div>
      )}

      <div className="relative aspect-[16/10] overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={shot.src}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : variant === "pixel" ? { clipPath: "inset(0 100% 0 0)" } : { clipPath: "inset(100% 0 0 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 1 }}
            transition={variant === "pixel" ? { duration: 0.55, ease: (t: number) => Math.round(t * 8) / 8 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              decoding="async"
              className={`absolute inset-[-4%] h-[108%] w-[108%] max-w-none object-cover object-top ${variant === "pixel" ? "pixelated" : ""}`}
              style={reduce ? undefined : { x: ix, y: iy }}
              animate={{ scale: hover ? 1.06 : 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>
        </AnimatePresence>

        <motion.div
          className={`pointer-events-none absolute bottom-4 left-4 ${variant === "pixel" ? "bg-gold px-3 py-2 font-pixel text-[8px] text-night shadow-[3px_3px_0_#000]" : variant === "lab" ? "bg-acid px-3 py-2 font-labmono text-[10px] uppercase tracking-wider text-labink" : "label rounded-full bg-ink px-4 py-2 text-paper"}`}
          initial={false}
          animate={{ y: hover ? 0 : 14, opacity: hover ? 1 : 0 }}
          transition={{ duration: 0.35 }}
        >
          {shot.caption} — {external ? "play it live ↗" : "open case study"}
        </motion.div>
      </div>
    </motion.a>
  );
}
