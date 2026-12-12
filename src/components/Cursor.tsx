import { useEffect, useRef, useState } from "react";
import { useFinePointer, useReducedMotionPref } from "../hooks/useMedia";

/**
 * A minimal cursor: a small dot that follows the pointer closely and grows softly
 * over links, buttons and project previews. Inside the BitLore world
 * (data-cursor="pixel") it turns into a small square.
 */
type Mode = "default" | "hover" | "pixel";

export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const enabled = fine && !reduced;
  const dot = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("has-cursor", enabled);
    if (!enabled) return;
    const target = { x: -100, y: -100 };
    const pos = { ...target };
    let raf = 0;

    const resolve = (node: Element | null) => {
      const el = node?.closest?.("[data-cursor], a, button, label, select");
      if (!el) return setMode("default");
      setMode(el.getAttribute("data-cursor") === "pixel" ? "pixel" : "hover");
    };
    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      resolve(e.target as Element | null);
    };
    // Content moves under a still pointer while scrolling: re-check what is underneath.
    const scroll = () => resolve(document.elementFromPoint(target.x, target.y));
    const leave = () => setVisible(false);
    const pd = () => setDown(true);
    const pu = () => setDown(false);

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.4;
      pos.y += (target.y - pos.y) * 0.4;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pd);
    window.addEventListener("pointerup", pu);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointerup", pu);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "hover" ? 34 : mode === "pixel" ? 14 : 8;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]" style={{ mixBlendMode: mode === "pixel" ? "normal" : "difference" }}>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform" style={{ opacity: visible ? 1 : 0, transition: "opacity .3s" }}>
        <div
          className="-translate-x-1/2 -translate-y-1/2"
          style={{
            width: size,
            height: size,
            borderRadius: mode === "pixel" ? 0 : 999,
            background: mode === "pixel" ? "#f2c14e" : "#fff",
            opacity: mode === "hover" ? 0.9 : 1,
            transform: `scale(${down ? 0.7 : 1})`,
            transition: "width .35s cubic-bezier(.16,1,.3,1), height .35s cubic-bezier(.16,1,.3,1), border-radius .25s, transform .15s",
          }}
        />
      </div>
    </div>
  );
}
