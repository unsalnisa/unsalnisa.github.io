import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PixelSprite from "./PixelSprite";

/**
 * A tiny blinking pixel hidden in the footer. Click it a few times and the
 * BitLore hero builds a little tower, revealing a message.
 */
export default function EasterEgg() {
  const [clicks, setClicks] = useState(0);
  const found = clicks >= 3;

  return (
    <div className="relative flex items-center gap-3">
      <AnimatePresence>
        {clicks > 0 && (
          <motion.div className="flex items-end gap-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-hidden>
            {[...Array(Math.min(clicks, 3))].map((_, i) => (
              <motion.span key={i} className="block w-2 bg-indigo" initial={{ height: 0 }} animate={{ height: 8 + i * 8 }}
                transition={{ ease: (t: number) => Math.round(t * 4) / 4, duration: 0.3 }} />
            ))}
            {found && (
              <motion.span initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 12 }}>
                <PixelSprite name="HERO" scale={2} />
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {found && (
          <motion.p role="status" className="font-pixel text-[9px] leading-relaxed text-indigo"
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            Curiosity is always under construction.
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-label={found ? "Hide the secret" : "A small secret"}
        title={found ? "" : "Psst…"}
        onClick={() => setClicks((c) => (c >= 3 ? 0 : c + 1))}
        data-cursor="pixel"
        data-cursor-label={found ? "RESET" : "?"}
        className="grid h-6 w-6 place-items-center"
      >
        <span className="block h-2.5 w-2.5 bg-indigo" style={{ animation: found ? "none" : "egg 1.2s steps(2) infinite" }} />
        <style>{`@keyframes egg{50%{opacity:.15}}`}</style>
      </button>
    </div>
  );
}
