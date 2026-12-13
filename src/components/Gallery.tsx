import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Shot } from "../data/projects";

/**
 * Horizontal gallery of real app screens. Scroll, drag with the mouse, use the arrow buttons
 * or the keyboard; click a screen to open it full-screen.
 */
export default function Gallery({ shots, theme }: { shots: Shot[]; theme: "derm" | "pixel" | "lab" }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [open, setOpen] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const pixel = theme === "pixel";

  const scrollBy = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (el) setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };

  const close = useCallback(() => setOpen(null), []);
  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); close(); }
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % shots.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + shots.length) % shots.length));
    };
    window.addEventListener("keydown", key, true);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key, true); document.body.style.overflow = ""; };
  }, [open, close, shots.length]);

  return (
    <div>
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:gap-8 md:px-10"
        tabIndex={0}
        aria-label="Screens gallery, scroll horizontally"
        onKeyDown={(e) => { if (e.key === "ArrowRight") scrollBy(1); if (e.key === "ArrowLeft") scrollBy(-1); }}
        onPointerDown={(e) => { if (e.pointerType !== "mouse") return; drag.current = { down: true, x: e.clientX, left: track.current!.scrollLeft, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.down) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 4) d.moved = true;
          track.current!.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => { drag.current.down = false; }}
        onPointerLeave={() => { drag.current.down = false; }}
        data-cursor="view"
        data-cursor-label="DRAG"
        style={{ scrollSnapType: drag.current.down ? "none" : undefined }}
      >
        {shots.map((s, i) => (
          <figure key={s.src} className="w-[82vw] shrink-0 snap-start md:w-[58vw] lg:w-[46vw]">
            <motion.button
              type="button"
              onClick={() => { if (!drag.current.moved) setOpen(i); }}
              className={`block w-full overflow-hidden ${pixel ? "border-4 border-parch shadow-[6px_6px_0_#000]" : "rounded-2xl ring-1 ring-black/5 shadow-[0_30px_60px_-35px_rgba(0,0,0,.35)]"}`}
              data-cursor={pixel ? "pixel" : "view"}
              data-cursor-label="OPEN"
              aria-label={`Open screen ${i + 1}: ${s.caption}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
            >
              <img src={s.src} alt={s.alt} loading="lazy" decoding="async" draggable={false}
                className={`aspect-[16/10] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03] ${pixel ? "pixelated" : ""}`} />
            </motion.button>
            <figcaption className={`mt-4 flex gap-4 ${pixel ? "font-pixel text-[9px] leading-relaxed text-parch/80" : "text-sm text-mute"}`}>
              <span className={pixel ? "text-gold" : "label"}>{String(i + 1).padStart(2, "0")}</span>
              <span>{s.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mx-5 mt-4 flex items-center gap-6 md:mx-10">
        <div className={`relative h-px flex-1 ${pixel ? "h-1 bg-parch/20" : "bg-line"}`}>
          <div className={`absolute inset-y-0 left-0 ${pixel ? "bg-gold" : "bg-ink"}`} style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => scrollBy(d)} aria-label={d < 0 ? "Previous screens" : "Next screens"}
              className={`grid h-12 w-12 place-items-center ${pixel ? "border-4 border-parch font-pixel text-xs text-parch hover:bg-parch hover:text-night" : "rounded-full border border-ink/20 hover:bg-ink hover:text-paper"}`}>
              {d < 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={shots[open].caption}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/90 p-4 md:p-10"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.img
              key={shots[open].src}
              src={shots[open].src}
              alt={shots[open].alt}
              className={`max-h-[80vh] max-w-full rounded-lg object-contain ${pixel ? "pixelated" : ""}`}
              initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            />
            <div className="mt-6 flex items-center gap-6 text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
              <button className="rounded-full border border-white/30 px-4 py-2" onClick={() => setOpen((open - 1 + shots.length) % shots.length)} aria-label="Previous screen">←</button>
              <span>{open + 1} / {shots.length} · {shots[open].caption}</span>
              <button className="rounded-full border border-white/30 px-4 py-2" onClick={() => setOpen((open + 1) % shots.length)} aria-label="Next screen">→</button>
              <button className="rounded-full border border-white/30 px-4 py-2" onClick={close} autoFocus>Close</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
