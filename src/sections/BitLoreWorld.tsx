import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import PixelSprite, { type SpriteName } from "../components/PixelSprite";
import PixelWipe from "../components/PixelWipe";
import PreviewFrame from "../components/PreviewFrame";
import type { Project } from "../data/projects";
import { workHref } from "../router";
import { useFinePointer } from "../hooks/useMedia";

const pixelBtn = "inline-flex items-center gap-2 bg-gold px-4 py-3 font-pixel text-[10px] text-night shadow-[4px_4px_0_#000] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#000] hover:-translate-y-0.5";

function Stars() {
  // deterministic little star field
  const stars = Array.from({ length: 46 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 61) % 100, d: (i % 5) * 0.6, s: i % 3 === 0 ? 4 : 2 }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span key={i} className="absolute bg-parch" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animation: `twinkle 3s steps(3) ${s.d}s infinite` }} />
      ))}
      <style>{`@keyframes twinkle{0%,100%{opacity:.15}50%{opacity:.9}}`}</style>
    </div>
  );
}

function WalkingHero() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStep((s) => !s), 280);
    return () => clearInterval(id);
  }, [reduce]);
  return <PixelSprite name={step ? "HERO_STEP" : "HERO"} scale={5} title="BitLore hero" />;
}

type Particle = { id: number; x: number; y: number; sprite: SpriteName; dx: number };

/** Little coins, stars and hearts that pop out of the cursor while hovering the preview. */
function useParticles() {
  const [ps, setPs] = useState<Particle[]>([]);
  const last = useRef(0);
  const id = useRef(0);
  const spawn = (x: number, y: number) => {
    const now = performance.now();
    if (now - last.current < 140) return;
    last.current = now;
    const sprite: SpriteName = (["COIN", "STAR", "HEART"] as const)[id.current % 3];
    const p = { id: id.current++, x, y, sprite, dx: (Math.random() - 0.5) * 80 };
    setPs((arr) => [...arr.slice(-14), p]);
    setTimeout(() => setPs((arr) => arr.filter((q) => q.id !== p.id)), 900);
  };
  return { ps, spawn };
}

export default function BitLoreWorld({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const [gold, setGold] = useState(0);
  const visited = useRef(new Set<number>([0]));
  const xpRef = useRef<HTMLDivElement>(null);
  const xpSeen = useInView(xpRef, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const { ps, spawn } = useParticles();
  const live = project.link?.href ?? workHref(project.slug);

  const pick = (idx: number) => {
    setI(idx);
    if (!visited.current.has(idx)) { visited.current.add(idx); setGold((g) => g + 10); }
  };

  return (
    <section aria-labelledby="bitlore-title" className="relative mx-2 mt-6 overflow-hidden rounded-[24px] bg-night text-parch md:mx-4">
      <PixelWipe cols={22} rows={12} />
      <Stars />
      {/* sea-like pixel horizon */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-[repeating-linear-gradient(90deg,#262a52_0_16px,#1f2348_16px_32px)] opacity-60" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="font-pixel text-[9px] leading-loose text-gold">PROJECT {project.index} · {project.kicker.toUpperCase()}</div>
          <div className="flex items-center gap-4 font-pixel text-[9px]">
            <span className="flex items-center gap-2"><PixelSprite name="COIN" scale={2} /> {gold}</span>
            <span className="flex items-center gap-1">{[...Array(5)].map((_, k) => <PixelSprite key={k} name="HEART" scale={2} />)}</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <h3 id="bitlore-title" className="font-pixel text-[clamp(2.4rem,8vw,7.5rem)] leading-none text-parch [text-shadow:6px_6px_0_#000]">
            <a href={live} target="_blank" rel="noopener" data-cursor="pixel" aria-label="BitLore (opens the live game in a new tab)">BitLore</a>
          </h3>
          <div className="flex items-end gap-6 pb-2" aria-hidden={false}>
            <motion.div animate={reduce ? undefined : { x: [0, 18, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>
              <WalkingHero />
            </motion.div>
            <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 0.9, repeat: Infinity, ease: (t: number) => Math.round(t * 4) / 4 }}>
              <PixelSprite name="SLIME" scale={5} title="Knowledge Slime" />
            </motion.div>
            <motion.div className="max-sm:hidden" animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: (t: number) => Math.round(t * 4) / 4 }}>
              <PixelSprite name="BOOK_BOSS" scale={5} title="Book Monster boss" />
            </motion.div>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div
              className="relative"
              onPointerMove={(e) => {
                if (!fine || reduce) return;
                const r = e.currentTarget.getBoundingClientRect();
                spawn(e.clientX - r.left, e.clientY - r.top);
              }}
            >
              <PreviewFrame shots={project.previews} index={i} href={live} external variant="pixel" cursorLabel="PLAY" />
              <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
                <AnimatePresence>
                  {ps.map((p) => (
                    <motion.div key={p.id} className="absolute" style={{ left: p.x, top: p.y }}
                      initial={{ opacity: 1, y: 0, x: 0, scale: 0.6 }} animate={{ opacity: 0, y: -70, x: p.dx, scale: 1 }}
                      transition={{ duration: 0.85, ease: (t: number) => Math.round(t * 6) / 6 }}>
                      <PixelSprite name={p.sprite} scale={3} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="flex items-start gap-4 border-4 border-parch bg-night-2 p-5 shadow-[6px_6px_0_#000]">
              <PixelSprite name="RABBIT" scale={3} title="Wise Rabbit" className="shrink-0" />
              <div>
                <p className="font-pixel text-[9px] text-gold">WISE RABBIT</p>
                <p className="mt-3 text-[15px] leading-relaxed text-parch/90">
                  “Upload a PDF and its headings become the regions of a continent. I teach each topic — then you fight the monster with correct answers.”
                </p>
              </div>
            </div>

            <ul className="mt-8 grid grid-cols-2 gap-3" aria-label="Screens">
              {project.previews.map((p, idx) => (
                <li key={p.src}>
                  <button
                    type="button"
                    onPointerEnter={() => pick(idx)}
                    onFocus={() => pick(idx)}
                    onClick={() => pick(idx)}
                    aria-pressed={i === idx}
                    data-cursor="pixel"
                    className={`w-full border-4 px-3 py-3 text-left font-pixel text-[9px] leading-relaxed transition-colors ${
                      i === idx ? "border-gold bg-gold text-night shadow-[4px_4px_0_#000]" : "border-parch/30 text-parch/80 hover:border-parch"
                    }`}
                  >
                    {i === idx ? "▶ " : ""}{p.caption.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>

            <div ref={xpRef} className="mt-8">
              <div className="flex justify-between font-pixel text-[8px] text-parch/70"><span>REGION 1 · MEADOW</span><span>XP</span></div>
              <div className="mt-2 h-5 border-4 border-parch bg-night-2 p-[2px]">
                <motion.div className="h-full bg-[repeating-linear-gradient(90deg,#9ed36a_0_8px,#5fae4b_8px_16px)]"
                  initial={{ width: "0%" }} animate={{ width: xpSeen ? "72%" : "0%" }}
                  transition={{ duration: 1.6, ease: (t: number) => Math.round(t * 12) / 12 }} />
              </div>
            </div>

            <p className="mt-8 leading-relaxed text-parch/75">
              An AI-assisted learning RPG. Six biomes, wise animal teachers, three question types, boss fights, daily streaks
              and spaced review — with every lesson quoting its source sentence from your PDF.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href={live} target="_blank" rel="noopener" className={pixelBtn} data-cursor="pixel">▶ PLAY BITLORE ↗</a>
              <a href={workHref(project.slug)} className="inline-flex items-center gap-2 border-4 border-parch px-4 py-2 font-pixel text-[10px] text-parch hover:bg-parch hover:text-night" data-cursor="pixel">
                CASE STUDY
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
