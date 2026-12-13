import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import PreviewFrame from "../components/PreviewFrame";
import Magnetic from "../components/Magnetic";
import type { Project } from "../data/projects";
import { workHref } from "../router";
import scores from "../data/lastlyScores.json";

// Real output of LastlyLab's ML engine for every 2- and 3-ingredient mix of these six,
// computed offline from the trained model (src/data/lastlyScores.json).
type Combo = { score: number; verdict: string; pairs: { a: string; b: string; score: number; type: string; reason: string }[]; missing: string[] };
const combos = scores.combos as Record<string, Combo>;

const bench = [
  { id: "strawberry", name: "Strawberry", sym: "St", n: 1 },
  { id: "dark_chocolate", name: "Dark Chocolate", sym: "Dc", n: 2 },
  { id: "banana", name: "Banana", sym: "Ba", n: 3 },
  { id: "basil", name: "Basil", sym: "Bs", n: 4 },
  { id: "tomato", name: "Tomato", sym: "To", n: 5 },
  { id: "lemon", name: "Lemon", sym: "Le", n: 6 },
];
const nameOf = (id: string) => bench.find((b) => b.id === id)?.name ?? id;
const mono = "font-labmono text-[10px] uppercase tracking-[0.12em]";

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 90, damping: 18 });
  const text = useTransform(spring, (v) => Math.round(v).toString());
  useEffect(() => { mv.set(value); }, [value, mv]);
  return <motion.span>{reduce ? value : text}</motion.span>;
}

function Bench() {
  const [picked, setPicked] = useState<string[]>(["strawberry", "dark_chocolate", "banana"]);
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? [...p.slice(1), id] : [...p, id]));
  const combo = picked.length >= 2 ? combos[[...picked].sort().join("+")] : undefined;

  return (
    <div className="border border-labink/30 bg-labsheet">
      <div className={`flex items-center justify-between border-b border-labink/30 px-4 py-2.5 ${mono} text-labink`}>
        <span>Lab bench · try it</span>
        <span>{picked.length} / 3 on the table</span>
      </div>

      <ul className="grid grid-cols-3 border-b border-labink/30 sm:grid-cols-6" aria-label="Ingredients">
        {bench.map((b) => {
          const on = picked.includes(b.id);
          return (
            <li key={b.id} className="border-labink/20 [&:not(:last-child)]:border-r">
              <button
                type="button"
                onClick={() => toggle(b.id)}
                aria-pressed={on}
                className={`group relative flex w-full flex-col items-center gap-1 px-2 pb-2 pt-6 transition-colors ${on ? "bg-acid" : "hover:bg-labpaper"}`}
              >
                <span className={`absolute left-1.5 top-1 ${mono} text-[9px] text-labink/60`}>{String(b.n).padStart(2, "0")}</span>
                <span className="absolute right-1.5 top-0.5 font-lab text-sm font-extrabold text-labink">{b.sym}</span>
                <motion.img
                  src={`/projects/lastly/ingredients/${b.id}.webp`}
                  alt=""
                  className="h-14 w-14 object-contain"
                  animate={{ scale: on ? 1.08 : 1, rotate: on ? -4 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                />
                <span className={`${mono} text-[9px] text-labink`}>{b.name}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="min-h-[230px] p-5" aria-live="polite">
        {combo ? (
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className={`${mono} text-labink/60`}>Compatibility</p>
                <p className="font-lab text-7xl font-extrabold leading-none tracking-tight text-labink [font-stretch:75%]">
                  <CountUp value={combo.score} /><span className="text-2xl text-labink/50">/100</span>
                </p>
              </div>
              <span className={`${mono} bg-labink px-2.5 py-1.5 text-acid`}>{combo.verdict}</span>
            </div>
            <ul className="mt-5 space-y-2.5">
              <AnimatePresence initial={false}>
                {combo.pairs.map((p) => (
                  <motion.li key={`${p.a}-${p.b}`} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} layout>
                    <div className="flex items-baseline justify-between gap-3 text-sm text-labink">
                      <span className="font-medium">{nameOf(p.a)} × {nameOf(p.b)}</span>
                      <span className="font-lab text-lg font-extrabold">{p.score}</span>
                    </div>
                    <div className="mt-1 h-1.5 bg-labink/10">
                      <motion.div className="h-full" style={{ background: p.score >= 60 ? "#5d6a14" : p.score >= 40 ? "#c5d45a" : "#d65d3d" }}
                        initial={{ width: 0 }} animate={{ width: `${p.score}%` }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                    <p className={`${mono} mt-1 normal-case tracking-normal text-labink/60`}>{p.type} · {p.reason}</p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        ) : (
          <p className="pt-16 text-center font-lab text-2xl font-extrabold text-labink/40">Put two or three ingredients on the table.</p>
        )}
      </div>
      <p className={`border-t border-labink/30 px-4 py-2.5 ${mono} normal-case tracking-normal text-labink/60`}>
        <span className="mr-2 bg-acid px-1.5 py-0.5 uppercase tracking-[0.12em] text-labink">ML engine</span>
        Real scores from LastlyLab's trained model.
      </p>
    </div>
  );
}

export default function LabWorld({ project }: { project: Project }) {
  const [i, setI] = useState(0);

  return (
    <section
      aria-labelledby="lastly-title"
      className="relative mx-2 mt-6 overflow-hidden rounded-[24px] bg-labpaper text-labink md:mx-4"
      style={{ backgroundImage: "linear-gradient(rgba(36,40,32,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(36,40,32,.06) 1px, transparent 1px)", backgroundSize: "28px 28px" }}
    >
      <div className="relative mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className={`flex flex-wrap items-center justify-between gap-4 border-b border-labink/30 pb-3 ${mono}`}>
          <span>Project {project.index} · {project.kicker}</span>
          <span className="hidden sm:inline">Vol. 03 — The experimental food journal</span>
        </div>

        <h3 id="lastly-title" className="mt-8">
          <a href={workHref(project.slug)} data-cursor="view" className="block font-lab text-[clamp(3.6rem,15vw,15rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.04em] [font-stretch:75%]">
            LastlyLab
          </a>
        </h3>
        <motion.p
          className="mt-6 max-w-3xl font-lab text-[clamp(1.8rem,4vw,3.4rem)] font-extrabold leading-[0.95] tracking-tight [font-stretch:80%]"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
        >
          Flavor is an <span className="text-tomato">experiment.</span>
        </motion.p>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="max-w-md text-[#4a4d42]">
              An AI-powered flavor laboratory. A machine-learning model trained on 57,691 real recipes scores how well ingredients
              pair and explains why; a language model then turns the combination into a recipe — it never invents the score.
            </p>
            <div className="mt-8"><Bench /></div>
          </div>

          <div className="lg:col-span-7">
            <PreviewFrame shots={project.previews} index={i} href={workHref(project.slug)} variant="lab" cursorLabel="VIEW PROJECT" />
            <ul className="mt-8 grid grid-cols-2 border-l border-t border-labink/30 sm:grid-cols-4" aria-label="Screens">
              {project.previews.map((p, idx) => (
                <li key={p.src} className="border-b border-r border-labink/30">
                  <button
                    type="button"
                    onPointerEnter={() => setI(idx)}
                    onFocus={() => setI(idx)}
                    onClick={() => setI(idx)}
                    aria-pressed={i === idx}
                    className={`flex w-full flex-col items-start gap-2 px-3 py-3 text-left transition-colors ${i === idx ? "bg-labink text-labpaper" : "hover:bg-labsheet"}`}
                  >
                    <span className={`${mono} ${i === idx ? "text-acid" : "text-labink/60"}`}>Fig. {String(idx + 1).padStart(2, "0")}</span>
                    <span className="font-lab text-lg font-extrabold leading-tight [font-stretch:85%]">{p.caption}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 7).map((s) => <li key={s} className={`${mono} border border-labink/30 px-2 py-1 normal-case tracking-normal`}>{s}</li>)}
              </ul>
              <Magnetic>
                <a href={workHref(project.slug)} className={`group inline-flex items-center gap-3 bg-labink px-6 py-3.5 ${mono} text-acid`}>
                  Read the lab report <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
