import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import PreviewFrame from "../components/PreviewFrame";
import Magnetic from "../components/Magnetic";
import type { Project } from "../data/projects";
import { workHref } from "../router";

// Interface motifs recreated from the real app: the traffic-light verdict and the probability bars.
const verdicts = [
  { label: "Uygun", en: "Suitable", dot: "#647d6b", bg: "#f1f4f1" },
  { label: "Dikkat", en: "Caution", dot: "#b8892e", bg: "#faf6ec" },
  { label: "Riskli", en: "Risky", dot: "#a8483c", bg: "#faf1ef" },
];
const bars = ["Kuru · Dry", "Normal", "Karma · Combination", "Yağlı · Oily"];

function UIDetail() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.6 });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen || reduce) return;
    const id = setInterval(() => setV((x) => (x + 1) % 3), 2200);
    return () => clearInterval(id);
  }, [seen, reduce]);
  // Illustrative distributions, cycling to show how the result card behaves.
  const dist = [[4, 18, 70, 8], [62, 30, 6, 2], [2, 6, 24, 68]][v];

  return (
    <div ref={ref} className="rounded-2xl border border-[#dcd7cd] bg-white/80 p-5 font-sans" aria-hidden>
      <div className="flex items-center justify-between">
        <span className="font-garamond text-xl">Olasılıklar</span>
        <motion.span key={v} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="flex items-center gap-2 rounded-full border px-3 py-1 text-xs" style={{ background: verdicts[v].bg, borderColor: verdicts[v].dot + "55" }}>
          <i className="h-2 w-2 rounded-full" style={{ background: verdicts[v].dot }} /> {verdicts[v].label}
          <span className="text-mute">· {verdicts[v].en}</span>
        </motion.span>
      </div>
      <div className="mt-4 space-y-3">
        {bars.map((b, i) => (
          <div key={b}>
            <div className="flex justify-between text-[11px] text-[#5c5b57]"><span>{b}</span><span>%{dist[i]}</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-[#ebe8e1]">
              <motion.div className="h-full rounded-full bg-[#6b7f70]" initial={{ width: 0 }} animate={{ width: seen ? `${dist[i]}%` : 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] leading-snug text-[#8e8c86]">Interface motif from the app · illustrative values</p>
    </div>
  );
}

export default function DermWorld({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 24]);
  const numY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

  return (
    <motion.section
      ref={ref}
      aria-labelledby="derm-title"
      className="relative mx-2 overflow-hidden bg-ivory text-ink md:mx-4"
      style={{ scale, borderRadius: radius }}
    >
      {/* soft clinical gradient */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,#cdd6cf_0%,transparent_65%)] opacity-70" />

      <div className="relative mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex items-start justify-between gap-6">
          <div className="label flex flex-wrap gap-x-5 gap-y-1 text-[#56675a]">
            <span>Project {project.index}</span><span>{project.kicker}</span>
          </div>
          <motion.span className="font-garamond max-md:hidden text-[clamp(5rem,14vw,13rem)] leading-[0.7] text-[#cdd6cf]" style={{ y: numY }} aria-hidden>
            {project.index}
          </motion.span>
        </div>

        <h3 id="derm-title" className="mt-8 font-garamond text-[clamp(3.4rem,10vw,10rem)] leading-[0.9] tracking-tight md:-mt-16">
          <a href={workHref(project.slug)} data-cursor="view" data-cursor-label="VIEW PROJECT" className="hover:text-[#56675a]">
            Derm<em className="italic text-[#6b7f70]">Assistant</em>
          </a>
        </h3>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="font-garamond text-3xl italic leading-tight">“{project.tagline}”</p>
            <p className="mt-5 text-[#5c5b57]">
              An ML-powered skin analysis and skincare recommendation platform. A short questionnaire predicts your skin type,
              then every product is checked against your profile with a clear, explained verdict.
            </p>

            <ul className="mt-8 space-y-1" aria-label="Screens">
              {project.previews.map((p, idx) => (
                <li key={p.src}>
                  <button
                    type="button"
                    onPointerEnter={() => setI(idx)}
                    onFocus={() => setI(idx)}
                    onClick={() => setI(idx)}
                    aria-pressed={i === idx}
                    className="group flex w-full items-center gap-4 border-b border-[#dcd7cd] py-3 text-left"
                  >
                    <span className="label w-6 text-[#8e9e92]">0{idx + 1}</span>
                    <span className={`flex-1 text-lg transition-all duration-500 ${i === idx ? "translate-x-2 font-garamond text-2xl italic text-ink" : "text-[#5c5b57]"}`}>{p.caption}</span>
                    <motion.span className="h-2 w-2 rounded-full bg-[#6b7f70]" animate={{ scale: i === idx ? 1 : 0 }} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 hidden lg:block"><UIDetail /></div>
          </div>

          <div className="lg:col-span-8">
            <PreviewFrame shots={project.previews} index={i} href={workHref(project.slug)} variant="derm" cursorLabel="VIEW PROJECT" />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => <li key={s} className="rounded-full border border-[#dcd7cd] px-3 py-1 text-xs text-[#5c5b57]">{s}</li>)}
              </ul>
              <Magnetic>
                <a href={workHref(project.slug)} data-cursor-label="OPEN" className="group flex items-center gap-3 rounded-full bg-[#1e1e1e] px-6 py-3 text-sm text-white">
                  Read the case study <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </Magnetic>
            </div>
            <div className="mt-8 lg:hidden"><UIDetail /></div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
