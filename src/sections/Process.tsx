import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { process as steps } from "../data/site";

const stepColors = ["#F03172", "#FFAE00", "#98B3EA", "#CAC307"];

const glyphs = [
  // discover: magnifier
  <svg key="d" viewBox="0 0 48 48" className="h-full w-full"><circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M29 29l11 11" stroke="currentColor" strokeWidth="1.5" /></svg>,
  // structure: grid
  <svg key="s" viewBox="0 0 48 48" className="h-full w-full">{[8, 20, 32].map((x) => [8, 20, 32].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />))}</svg>,
  // create: spark
  <svg key="c" viewBox="0 0 48 48" className="h-full w-full"><path d="M24 4v40M4 24h40M10 10l28 28M38 10L10 38" stroke="currentColor" strokeWidth="1.5" /></svg>,
  // refine: concentric
  <svg key="r" viewBox="0 0 48 48" className="h-full w-full">{[18, 12, 6].map((r) => <circle key={r} cx="24" cy="24" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />)}<circle cx="24" cy="24" r="1.5" fill="currentColor" /></svg>,
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const bg = useTransform(scrollYProgress, [0, 0.15], ["#F9F3DB", "#181A4D"]);

  return (
    <motion.section ref={ref} id="process" aria-labelledby="process-title" className="relative text-paper" style={{ background: reduce ? "#181A4D" : bg }}>
      <div className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
        <div className="label mb-14 flex items-center gap-4 text-paper/50">
          <span>( 04 )</span><span className="h-px w-16 bg-paper/20" /><span>My process</span>
        </div>
        <h2 id="process-title" className="max-w-4xl font-display text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] tracking-tight">
          From idea <em className="bg-gradient-to-r from-coral via-saffron to-powder bg-clip-text pr-2 text-transparent">to interface.</em>
        </h2>

        <div className="relative mt-20 md:mt-28">
          {/* connecting line, drawn by scroll */}
          <div aria-hidden className="absolute left-[11px] top-0 h-full w-px bg-paper/15 md:left-0 md:top-[11px] md:h-px md:w-full" />
          <motion.div aria-hidden className="absolute left-[11px] top-0 hidden h-[2px] w-full origin-left bg-gradient-to-r from-coral via-saffron via-60% to-powder md:top-[11px] md:left-0 md:block" style={{ scaleX: progress }} />
          <motion.div aria-hidden className="absolute left-[11px] top-0 h-full w-[2px] origin-top bg-gradient-to-b from-coral via-saffron to-powder md:hidden" style={{ scaleY: progress }} />

          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {steps.map((s, i) => {
              const start = i / steps.length;
              return <Step key={s.n} s={s} i={i} progress={progress} start={start} reduce={reduce} />;
            })}
          </ol>
        </div>
      </div>
    </motion.section>
  );
}

function Step({ s, i, progress, start, reduce }: { s: (typeof steps)[number]; i: number; progress: MotionValue<number>; start: number; reduce: boolean | null }) {
    const on = useTransform(progress, [start, start + 0.12], [0, 1]);
    const scale = useTransform(on, [0, 1], [0.6, 1]);
    const op = useTransform(on, [0, 1], [0.25, 1]);
    const y = useTransform(on, [0, 1], [30, 0]);
    return (
      <li className="relative pl-12 md:pl-0 md:pt-14">
        <motion.span aria-hidden className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border-2 bg-indigo" style={{ scale, borderColor: stepColors[i] }}>
          <motion.span className="h-2 w-2 rounded-full" style={{ opacity: on, background: stepColors[i] }} />
        </motion.span>
        <motion.div style={reduce ? undefined : { opacity: op, y }}>
          <div className="mb-6 h-12 w-12" style={{ color: stepColors[i] }}>{glyphs[i]}</div>
          <span className="label text-paper/50">{s.n}</span>
          <h3 className="mt-2 font-display text-4xl md:text-5xl">{s.title}</h3>
          <p className="mt-3 max-w-xs text-paper/65">{s.text}</p>
        </motion.div>
      </li>
    );
  }
